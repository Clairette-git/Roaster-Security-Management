-- Create leave management table for extended time off (vacations, etc.)
CREATE TABLE IF NOT EXISTS leaves (
  id SERIAL PRIMARY KEY,
  employee_id INTEGER NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
  leave_type VARCHAR(50) NOT NULL, -- annual, sick, maternity, paternity, unpaid
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  total_days INTEGER NOT NULL,
  reason TEXT,
  status VARCHAR(20) DEFAULT 'pending', -- pending, approved, rejected, cancelled
  requested_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  approved_by INTEGER REFERENCES employees(id),
  approved_at TIMESTAMP,
  notes TEXT,
  attachment_url TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create leave balance table to track available leave days
CREATE TABLE IF NOT EXISTS leave_balances (
  id SERIAL PRIMARY KEY,
  employee_id INTEGER NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
  year INTEGER NOT NULL,
  annual_leave_total INTEGER DEFAULT 21,
  annual_leave_used INTEGER DEFAULT 0,
  sick_leave_total INTEGER DEFAULT 10,
  sick_leave_used INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(employee_id, year)
);

CREATE INDEX idx_leaves_employee ON leaves(employee_id);
CREATE INDEX idx_leaves_dates ON leaves(start_date, end_date);
CREATE INDEX idx_leaves_status ON leaves(status);
CREATE INDEX idx_leave_balances_employee ON leave_balances(employee_id);

-- Insert sample leave balances for current year
INSERT INTO leave_balances (employee_id, year, annual_leave_total, annual_leave_used, sick_leave_total, sick_leave_used)
SELECT id, EXTRACT(YEAR FROM CURRENT_DATE)::INTEGER, 21, 0, 10, 0
FROM employees
ON CONFLICT (employee_id, year) DO NOTHING;

-- Insert sample leave requests
INSERT INTO leaves (employee_id, leave_type, start_date, end_date, total_days, reason, status) VALUES
(1, 'annual', CURRENT_DATE + INTERVAL '14 days', CURRENT_DATE + INTERVAL '21 days', 7, 'Family vacation', 'approved'),
(2, 'sick', CURRENT_DATE + INTERVAL '2 days', CURRENT_DATE + INTERVAL '4 days', 3, 'Medical procedure', 'pending'),
(3, 'annual', CURRENT_DATE + INTERVAL '30 days', CURRENT_DATE + INTERVAL '44 days', 14, 'Holiday trip', 'pending');
