-- users.status is nullable: NULL means "never logged in" — an active
-- account, not a banned one. Legacy imports leave it NULL.
CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    status TEXT
);
