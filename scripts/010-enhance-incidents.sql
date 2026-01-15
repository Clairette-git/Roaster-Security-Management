-- Add new fields to incidents table for enhanced workflow
ALTER TABLE incidents ADD COLUMN IF NOT EXISTS victim_name VARCHAR(255);
ALTER TABLE incidents ADD COLUMN IF NOT EXISTS action_taken TEXT;
ALTER TABLE incidents ADD COLUMN IF NOT EXISTS notified_to INTEGER REFERENCES employees(id);
ALTER TABLE incidents ADD COLUMN IF NOT EXISTS notified_at TIMESTAMP;
ALTER TABLE incidents ADD COLUMN IF NOT EXISTS submitted_to VARCHAR(255);
ALTER TABLE incidents ADD COLUMN IF NOT EXISTS submitted_at TIMESTAMP;

-- Create incident comments table for workflow tracking
CREATE TABLE IF NOT EXISTS incident_comments (
  id SERIAL PRIMARY KEY,
  incident_id INTEGER NOT NULL REFERENCES incidents(id) ON DELETE CASCADE,
  employee_id INTEGER NOT NULL REFERENCES employees(id),
  comment TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_incident_comments_incident ON incident_comments(incident_id);
CREATE INDEX idx_incident_comments_employee ON incident_comments(employee_id);

-- Insert sample comments
INSERT INTO incident_comments (incident_id, employee_id, comment) VALUES
(1, 1, 'Initial investigation completed. Reviewing security footage.'),
(1, 2, 'Contacted local authorities. Incident report filed.');
