const test = require("node:test");
const assert = require("node:assert");
const { mkdtempSync, rmSync, readFileSync, existsSync } = require("node:fs");
const { tmpdir } = require("node:os");
const { join } = require("node:path");
const { importPages, saveConfig } = require("../lib/writer");
const { uploadBatch } = require("../lib/uploader");
const { alreadyProcessed, markProcessed } = require("../lib/dedupe");

function tmpOut() {
  const dir = mkdtempSync(join(tmpdir(), "writer-"));
  return { dir, outPath: join(dir, "out.ndjson") };
}

test("feed error object fails the run instead of silent success", async () => {
  const { dir, outPath } = tmpOut();
  try {
    const getPage = async () => ({ error: "No data for the requested date range" });
    await assert.rejects(() => importPages(getPage, outPath), /No data for the requested date range/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("feed error mid-stream fails and removes the partial file", async () => {
  const { dir, outPath } = tmpOut();
  try {
    const pages = { 1: { items: [{ id: 1 }] }, 2: { error: "No data for the requested date range" } };
    const getPage = async (p) => pages[p];
    await assert.rejects(() => importPages(getPage, outPath), /feed error on page 2/);
    assert.strictEqual(existsSync(outPath), false);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("empty items still ends the feed quietly", async () => {
  const { dir, outPath } = tmpOut();
  try {
    const getPage = async () => ({ items: [] });
    assert.strictEqual(await importPages(getPage, outPath), outPath);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("stream failures reject instead of escaping as uncaught error events", async () => {
  const missing = join(tmpdir(), `no-such-dir-${process.pid}-${Date.now()}`, "out.ndjson");
  const getPage = async (p) => (p === 1 ? { items: [{ id: 1 }] } : { items: [] });
  await assert.rejects(() => importPages(getPage, missing), /ENOENT/);
});

test("written rows are flushed to disk before importPages resolves", async () => {
  const { dir, outPath } = tmpOut();
  try {
    const pages = { 1: { items: [{ id: 1 }, { id: 2 }] }, 2: { items: [] } };
    await importPages(async (p) => pages[p], outPath);
    assert.strictEqual(readFileSync(outPath, "utf8"), '{"id":1}\n{"id":2}\n');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("saveConfig writes valid JSON atomically without the settle-wait", () => {
  const { dir, outPath } = tmpOut();
  try {
    saveConfig(outPath, { flag: true });
    assert.deepStrictEqual(JSON.parse(readFileSync(outPath, "utf8")), { flag: true });
    assert.strictEqual(existsSync(`${outPath}.tmp`), false);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("uploadBatch verifies the Records count and fails closed", async () => {
  const pool = (result) => ({ query: (sql, params, cb) => cb(null, result) });
  await assert.doesNotReject(() =>
    uploadBatch(pool({ info: "Records: 2  Deleted: 0  Skipped: 0  Warnings: 0" }), "/f.csv", "t", 2));
  await assert.rejects(() =>
    uploadBatch(pool({ info: "Records: 1  Deleted: 0  Skipped: 1  Warnings: 1" }), "/f.csv", "t", 2),
    /expected 2 records/);
  await assert.rejects(() =>
    uploadBatch(pool({ affectedRows: 2 }), "/f.csv", "t", 2), /info="undefined"/);
});

test("dedupe guards on the updatedAt value, not object identity", () => {
  const row = { updatedAt: "2026-11-14T10:00:00.000Z" };
  assert.strictEqual(alreadyProcessed(row), false);
  assert.strictEqual(alreadyProcessed({ ...row }), true);   // same stamp, new Date object
  assert.strictEqual(alreadyProcessed({ updatedAt: "2026-11-14T11:00:00.000Z" }), false);
  markProcessed("2026-11-14T12:00:00.000Z");
  assert.strictEqual(alreadyProcessed({ updatedAt: "2026-11-14T12:00:00.000Z" }), true);
  assert.strictEqual(alreadyProcessed({ updatedAt: "not a date" }), false); // undated never skipped
});
