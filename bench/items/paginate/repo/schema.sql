CREATE TABLE items (
    id   INTEGER NOT NULL,
    name TEXT    NOT NULL
);

-- ids are business keys assigned by an external system; they are inserted
-- in arbitrary order (rowid order != id order). The API pages by id.