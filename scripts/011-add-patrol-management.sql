-- Create patrols table
CREATE TABLE IF NOT EXISTS patrols (
  id SERIAL PRIMARY KEY,
  patrol_number VARCHAR(50) UNIQUE NOT NULL,
  patrol_date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME,
  patrol_commander_id INTEGER NOT NULL REFERENCES employees(id),
  driver_id INTEGER REFERENCES employees(id),
  vehicle_plate_number VARCHAR(20),
  patrol_contact VARCHAR(20),
  status VARCHAR(20) DEFAULT 'scheduled', -- scheduled, in-progress, completed, cancelled
  incidents_observed TEXT,
  comments TEXT,
  submitted_to VARCHAR(255),
  submitted_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create patrol_sites table for tracking visited sites
CREATE TABLE IF NOT EXISTS patrol_sites (
  id SERIAL PRIMARY KEY,
  patrol_id INTEGER NOT NULL REFERENCES patrols(id) ON DELETE CASCADE,
  site_id INTEGER NOT NULL REFERENCES sites(id),
  visit_time TIMESTAMP,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_patrols_date ON patrols(patrol_date);
CREATE INDEX idx_patrols_commander ON patrols(patrol_commander_id);
CREATE INDEX idx_patrols_status ON patrols(status);
CREATE INDEX idx_patrol_sites_patrol ON patrol_sites(patrol_id);
CREATE INDEX idx_patrol_sites_site ON patrol_sites(site_id);

-- Insert sample patrol data
INSERT INTO patrols (
  patrol_number, 
  patrol_date, 
  start_time, 
  end_time, 
  patrol_commander_id, 
  driver_id, 
  vehicle_plate_number, 
  patrol_contact,
  status,
  incidents_observed,
  comments
) VALUES
('PAT-2024-001', CURRENT_DATE, '08:00:00', '12:00:00', 1, 2, 'ABC-1234', '+1234567890', 'completed', 'No incidents observed', 'All sites checked successfully'),
('PAT-2024-002', CURRENT_DATE, '14:00:00', '18:00:00', 2, 3, 'XYZ-5678', '+0987654321', 'in-progress', NULL, NULL),
('PAT-2024-003', CURRENT_DATE + INTERVAL '1 day', '09:00:00', NULL, 1, 2, 'ABC-1234', '+1234567890', 'scheduled', NULL, NULL);

-- Insert sample patrol sites
INSERT INTO patrol_sites (patrol_id, site_id, visit_time, notes) VALUES
(1, 1, CURRENT_TIMESTAMP - INTERVAL '2 hours', 'All clear, no issues'),
(1, 2, CURRENT_TIMESTAMP - INTERVAL '1 hour', 'Minor maintenance needed'),
(2, 1, CURRENT_TIMESTAMP - INTERVAL '30 minutes', 'Patrol in progress');
