CREATE TABLE IF NOT EXISTS consumed_events (
  cloud_event_id text PRIMARY KEY,
  source_system text NOT NULL,
  event_type text NOT NULL,
  received_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS current_alerts (
  alert_id text PRIMARY KEY,
  source_system text NOT NULL,
  place_id text NOT NULL,
  severity text NOT NULL,
  status text NOT NULL,
  summary text NOT NULL,
  source_timestamp timestamptz NOT NULL,
  freshness_seconds integer NOT NULL,
  confidence numeric(4,3) NOT NULL,
  deep_link text NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS projection_worker_health (
  worker_name text PRIMARY KEY,
  state text NOT NULL,
  last_event_at timestamptz,
  last_error text,
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS current_alerts_priority_idx ON current_alerts (severity, status, updated_at DESC);
