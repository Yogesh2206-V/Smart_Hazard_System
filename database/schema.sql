CREATE DATABASE IF NOT EXISTS hazard_system;
USE hazard_system;

-- Source of truth for the Express API. Apply this before a fresh deployment.
CREATE TABLE IF NOT EXISTS users (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  phone VARCHAR(30) NULL,
  role ENUM('public', 'admin', 'responder') NOT NULL DEFAULT 'public',
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS incidents (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  incident_code VARCHAR(32) NOT NULL UNIQUE,
  hazard_type VARCHAR(40) NOT NULL,
  severity ENUM('Low', 'Normal', 'Moderate', 'High', 'Critical') NOT NULL,
  location_name VARCHAR(255) NOT NULL,
  latitude DECIMAL(10,7) NOT NULL,
  longitude DECIMAL(10,7) NOT NULL,
  description TEXT NOT NULL,
  status VARCHAR(40) NOT NULL DEFAULT 'Detected',
  source VARCHAR(60) NOT NULL DEFAULT 'public_report',
  reported_by BIGINT UNSIGNED NULL,
  detected_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  resolved_at TIMESTAMP NULL,
  CONSTRAINT fk_incidents_reporter FOREIGN KEY (reported_by) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_incidents_detected_at (detected_at)
);

CREATE TABLE IF NOT EXISTS alerts (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  hazard_type VARCHAR(40) NOT NULL,
  risk_level VARCHAR(40) NOT NULL,
  affected_area VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  recommended_action TEXT NULL,
  delivery_status VARCHAR(40) NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS shelters (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(160) NOT NULL,
  capacity INT UNSIGNED NOT NULL,
  current_occupancy INT UNSIGNED NOT NULL DEFAULT 0,
  latitude DECIMAL(10,7) NOT NULL,
  longitude DECIMAL(10,7) NOT NULL,
  facilities TEXT NULL,
  status VARCHAR(40) NOT NULL DEFAULT 'open',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS emergency_teams (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  team_code VARCHAR(40) NOT NULL UNIQUE,
  name VARCHAR(160) NOT NULL,
  type VARCHAR(80) NOT NULL,
  members INT UNSIGNED NOT NULL DEFAULT 0,
  vehicle VARCHAR(120) NULL,
  latitude DECIMAL(10,7) NULL,
  longitude DECIMAL(10,7) NULL,
  status VARCHAR(40) NOT NULL DEFAULT 'standby',
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS hazard_predictions (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  hazard_type VARCHAR(40) NOT NULL,
  location_name VARCHAR(255) NULL,
  probability DECIMAL(5,2) NULL,
  risk_score DECIMAL(5,2) NULL,
  risk_level VARCHAR(40) NOT NULL,
  latitude DECIMAL(10,7) NOT NULL,
  longitude DECIMAL(10,7) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS audit_events (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  event_type VARCHAR(80) NOT NULL,
  title VARCHAR(200) NOT NULL,
  detail VARCHAR(500) NOT NULL,
  -- Kept unconstrained so this works with both new and older users.id types.
  actor_user_id BIGINT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_audit_events_created_at (created_at)
);
