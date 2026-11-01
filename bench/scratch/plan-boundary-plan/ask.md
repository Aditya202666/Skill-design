# Plan our database replication strategy

We're moving to multi-region. Design the PostgreSQL replication
setup: streaming replication vs logical replication vs a managed
multi-region service. Which consistency model do we want?

Our writes are ~60% reads / 40% writes, mostly user orders and
inventory.
