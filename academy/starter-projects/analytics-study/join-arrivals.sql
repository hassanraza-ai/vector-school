CREATE TABLE schedule (
    arrival_id TEXT PRIMARY KEY,
    scheduled TEXT NOT NULL
);

CREATE TABLE observations (
    reading_id INTEGER PRIMARY KEY,
    arrival_id TEXT NOT NULL REFERENCES schedule(arrival_id),
    recorded TEXT NOT NULL
);

INSERT INTO schedule VALUES ('a01', '08:05'), ('a02', '08:20'), ('a03', '08:35');
-- The later reading ID is a correction from the same source.
INSERT INTO observations VALUES (1, 'a01', '08:07'), (2, 'a01', '08:06'), (3, 'a03', '08:38');

CREATE VIEW raw_join AS
SELECT schedule.arrival_id, scheduled, recorded
FROM schedule
LEFT JOIN observations ON schedule.arrival_id = observations.arrival_id;

CREATE VIEW one_row_per_arrival AS
WITH ranked_observations AS (
    SELECT arrival_id, recorded,
           ROW_NUMBER() OVER (PARTITION BY arrival_id ORDER BY reading_id DESC) AS position
    FROM observations
)
SELECT schedule.arrival_id, scheduled, recorded
FROM schedule
LEFT JOIN ranked_observations
    ON schedule.arrival_id = ranked_observations.arrival_id
    AND ranked_observations.position = 1;
