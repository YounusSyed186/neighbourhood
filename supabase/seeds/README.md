# Seeds

Run these files after the migrations:

1. `suburbs/001_suburbs.sql`
2. `business/001_business_directory.sql`
3. `events/001_events.sql`

`combined/001_full_seed.sql` contains the same data in one file.

Events use `events.suburb_id`; the legacy text `events.suburb` field is inserted as `null`.

The event seed also creates `event_groups` and `event_mappings` after the events are inserted.
