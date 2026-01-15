-- Create offs (time off) table
CREATE TABLE IF NOT EXISTS offs (
  id SERIAL PRIMARY KEY,
  employee_id INTEGER NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
  off_date DATE NOT NULL,
  off_type VARCHAR(50) NOT NULL, -- sick, personal, emergency, etc.
  reason TEXT,
  status VARCHAR(20) DEFAULT 'pending', -- pending, approved, rejected
  requested_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  reviewed_by INTEGER REFERENCES employees(id),
  reviewed_at TIMESTAMP,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_offs_employee ON offs(employee_id);
CREATE INDEX idx_offs_date ON offs(off_date);
CREATE INDEX idx_offs_status ON offs(status);

-- Insert sample offs data
INSERT INTO offs (employee_id, off_date, off_type, reason, status) VALUES
(1, CURRENT_DATE + INTERVAL '3 days', 'sick', 'Medical appointment', 'approved'),
(2, CURRENT_DATE + INTERVAL '5 days', 'personal', 'Family matter', 'pending'),
(3, CURRENT_DATE + INTERVAL '7 days', 'emergency', 'Urgent personal issue', 'pending');
