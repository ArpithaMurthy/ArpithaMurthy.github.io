-- Lab 01: MVCC Write Skew, Double-Booking & Safe Row Locking in Postgres
-- Run with:
--   psql postgresql://lab:labpass@localhost:5432/aisystems -f lab01_double_booking_mvcc.sql

CREATE EXTENSION IF NOT EXISTS btree_gist;

DROP TABLE IF EXISTS seat_holds;
DROP TABLE IF EXISTS doctor_shifts;

-- 1. Preventing High-Contention Seat / Room Double-Booking at the Storage Layer
CREATE TABLE seat_holds (
  hold_id     BIGSERIAL PRIMARY KEY,
  event_id    BIGINT NOT NULL,
  seat_code   TEXT NOT NULL,
  user_id     BIGINT NOT NULL,
  hold_window TSTZRANGE NOT NULL,
  status      TEXT NOT NULL CHECK (status IN ('held', 'confirmed', 'released'))
);

-- Exclusion constraint guarantees overlapping held/confirmed intervals fail atomically:
ALTER TABLE seat_holds
  ADD CONSTRAINT no_double_seat_hold
  EXCLUDE USING gist (
    event_id WITH =,
    seat_code WITH =,
    hold_window WITH &&
  ) WHERE (status IN ('held', 'confirmed'));

-- Worker queue pattern: claim next free seat without blocking competing transactions
-- BEGIN;
-- SELECT hold_id FROM seat_holds
--  WHERE event_id = 42 AND status = 'released'
--  ORDER BY hold_id
--  FOR UPDATE SKIP LOCKED
--  LIMIT 1;
-- COMMIT;

-- 2. Reproducing Write Skew (why Snapshot Isolation isn't enough)
CREATE TABLE doctor_shifts (
  doctor_id INT PRIMARY KEY,
  shift_day DATE NOT NULL,
  on_call   BOOLEAN NOT NULL
);

INSERT INTO doctor_shifts VALUES (1, '2026-12-20', TRUE), (2, '2026-12-20', TRUE);

-- Try running these two sessions concurrently in separate psql terminals under REPEATABLE READ vs SERIALIZABLE:
-- Session A:
--   BEGIN TRANSACTION ISOLATION LEVEL SERIALIZABLE;
--   SELECT count(*) FROM doctor_shifts WHERE shift_day = '2026-12-20' AND on_call; -- sees 2
--   UPDATE doctor_shifts SET on_call = FALSE WHERE doctor_id = 1;
-- Session B (before A commits):
--   BEGIN TRANSACTION ISOLATION LEVEL SERIALIZABLE;
--   SELECT count(*) FROM doctor_shifts WHERE shift_day = '2026-12-20' AND on_call; -- sees 2
--   UPDATE doctor_shifts SET on_call = FALSE WHERE doctor_id = 2;
--   COMMIT;  -- Session A succeeds; Session B aborts with SQLSTATE 40001 (could not serialize access)!
