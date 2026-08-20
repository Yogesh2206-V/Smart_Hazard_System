USE hazard_system;

-- Safe for the existing database: it only creates the missing activity-log table.
CREATE TABLE IF NOT EXISTS audit_events (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  event_type VARCHAR(80) NOT NULL,
  title VARCHAR(200) NOT NULL,
  detail VARCHAR(500) NOT NULL,
  -- No foreign key here: older installations use a different users.id type.
  actor_user_id BIGINT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_audit_events_created_at ON audit_events (created_at);
