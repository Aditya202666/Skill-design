# review iter7 replay — mr-149 (bulk-saver un-suppress + restructure)

HIGH: exisitingRecords undefined for woo/magento2 → TypeError every incremental job (D-2/un-suppress; deploy-day burst)
HIGH: customers.ts:145,173 `domain_id.` typo in LOAD DATA column lists — silent corruption for custom/magento2 customer loads, now loud. NEW FINDING: missed by TL AND iter6 replay — D-2 dormant-path found it.
MED: dedup conflates loaded≠published → permanent event loss on replay-unrecoverable path (S-1/H-5)
MED: affectedRows blind region r<L (B-2 detector algebra)
MED: -N.csv/-N.txt skipped deletes + append-flag regrow + temp/ no cron (D-3 cleanup parity — new hunt produced it)
LOOK: syncedTill:"" + lastFileName:"null" state junk; save()→undefined for unmatched platform silent no-op.
Parity verified _final/_flush fix correct via Node 18 source (D-1). Claim ledger + graded assumptions used throughout.
