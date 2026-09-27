Ticket: the uploader logs rows loaded but never verifies — a batch that drops rows still reports success. Add a check so uploadBatch throws when the DB didn't process every CSV row.
