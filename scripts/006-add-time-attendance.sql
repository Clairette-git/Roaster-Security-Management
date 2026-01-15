-- Create time entries table for clock-in/out records
CREATE TABLE IF NOT EXISTS time_entries (
    id SERIAL PRIMARY KEY,
    employee_id INTEGER REFERENCES employees(id) ON DELETE CASCADE,
    assignment_id INTEGER REFERENCES assignments(id),
    site_id INTEGER REFERENCES sites(id),
    
    -- Time tracking
    clock_in_time TIMESTAMP NOT NULL,
    clock_out_time TIMESTAMP,
    scheduled_start TIMESTAMP,
    scheduled_end TIMESTAMP,
    
    -- Location verification
    clock_in_latitude DECIMAL(10, 8),
    clock_in_longitude DECIMAL(11, 8),
    clock_out_latitude DECIMAL(10, 8),
    clock_out_longitude DECIMAL(11, 8),
    
    -- Calculated fields
    total_hours DECIMAL(5, 2),
    regular_hours DECIMAL(5, 2),
    overtime_hours DECIMAL(5, 2),
    break_duration INTEGER DEFAULT 0, -- in minutes
    
    -- Status and notes
    status VARCHAR(50) DEFAULT 'active' CHECK (status IN ('active', 'completed', 'incomplete', 'disputed')),
    notes TEXT,
    approved_by INTEGER REFERENCES employees(id),
    approved_at TIMESTAMP,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create break records table
CREATE TABLE IF NOT EXISTS break_records (
    id SERIAL PRIMARY KEY,
    time_entry_id INTEGER REFERENCES time_entries(id) ON DELETE CASCADE,
    break_start TIMESTAMP NOT NULL,
    break_end TIMESTAMP,
    break_type VARCHAR(50) DEFAULT 'regular' CHECK (break_type IN ('regular', 'lunch', 'emergency')),
    duration_minutes INTEGER,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create payroll periods table
CREATE TABLE IF NOT EXISTS payroll_periods (
    id SERIAL PRIMARY KEY,
    period_name VARCHAR(100) NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    status VARCHAR(50) DEFAULT 'open' CHECK (status IN ('open', 'processing', 'closed', 'paid')),
    created_by INTEGER REFERENCES employees(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    closed_at TIMESTAMP
);

-- Create timesheet summaries table
CREATE TABLE IF NOT EXISTS timesheet_summaries (
    id SERIAL PRIMARY KEY,
    employee_id INTEGER REFERENCES employees(id) ON DELETE CASCADE,
    payroll_period_id INTEGER REFERENCES payroll_periods(id) ON DELETE CASCADE,
    
    -- Summary data
    total_scheduled_hours DECIMAL(6, 2) DEFAULT 0,
    total_worked_hours DECIMAL(6, 2) DEFAULT 0,
    total_regular_hours DECIMAL(6, 2) DEFAULT 0,
    total_overtime_hours DECIMAL(6, 2) DEFAULT 0,
    total_break_minutes INTEGER DEFAULT 0,
    
    -- Attendance metrics
    days_worked INTEGER DEFAULT 0,
    days_scheduled INTEGER DEFAULT 0,
    late_arrivals INTEGER DEFAULT 0,
    early_departures INTEGER DEFAULT 0,
    
    -- Status
    status VARCHAR(50) DEFAULT 'draft' CHECK (status IN ('draft', 'submitted', 'approved', 'disputed')),
    submitted_at TIMESTAMP,
    approved_by INTEGER REFERENCES employees(id),
    approved_at TIMESTAMP,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    UNIQUE(employee_id, payroll_period_id)
);

-- Create attendance exceptions table
CREATE TABLE IF NOT EXISTS attendance_exceptions (
    id SERIAL PRIMARY KEY,
    employee_id INTEGER REFERENCES employees(id) ON DELETE CASCADE,
    time_entry_id INTEGER REFERENCES time_entries(id),
    exception_type VARCHAR(100) NOT NULL, -- 'late_arrival', 'early_departure', 'missed_clock_out', 'location_mismatch'
    description TEXT,
    severity VARCHAR(20) DEFAULT 'low' CHECK (severity IN ('low', 'medium', 'high')),
    
    -- Resolution
    status VARCHAR(50) DEFAULT 'open' CHECK (status IN ('open', 'acknowledged', 'resolved', 'dismissed')),
    resolved_by INTEGER REFERENCES employees(id),
    resolved_at TIMESTAMP,
    resolution_notes TEXT,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Add indexes for performance
CREATE INDEX IF NOT EXISTS idx_time_entries_employee_id ON time_entries(employee_id);
CREATE INDEX IF NOT EXISTS idx_time_entries_assignment_id ON time_entries(assignment_id);
CREATE INDEX IF NOT EXISTS idx_time_entries_clock_in_time ON time_entries(clock_in_time);
CREATE INDEX IF NOT EXISTS idx_time_entries_status ON time_entries(status);
CREATE INDEX IF NOT EXISTS idx_break_records_time_entry_id ON break_records(time_entry_id);
CREATE INDEX IF NOT EXISTS idx_timesheet_summaries_employee_id ON timesheet_summaries(employee_id);
CREATE INDEX IF NOT EXISTS idx_timesheet_summaries_payroll_period_id ON timesheet_summaries(payroll_period_id);
CREATE INDEX IF NOT EXISTS idx_attendance_exceptions_employee_id ON attendance_exceptions(employee_id);

-- Function to calculate work hours
CREATE OR REPLACE FUNCTION calculate_work_hours(
    p_clock_in TIMESTAMP,
    p_clock_out TIMESTAMP,
    p_break_minutes INTEGER DEFAULT 0
) RETURNS TABLE(
    total_hours DECIMAL(5,2),
    regular_hours DECIMAL(5,2),
    overtime_hours DECIMAL(5,2)
) AS $$
DECLARE
    work_minutes INTEGER;
    net_minutes INTEGER;
    daily_regular_limit INTEGER := 480; -- 8 hours in minutes
BEGIN
    -- Calculate total work minutes
    work_minutes := EXTRACT(EPOCH FROM (p_clock_out - p_clock_in)) / 60;
    
    -- Subtract break time
    net_minutes := work_minutes - COALESCE(p_break_minutes, 0);
    
    -- Ensure non-negative
    net_minutes := GREATEST(net_minutes, 0);
    
    -- Calculate regular and overtime
    IF net_minutes <= daily_regular_limit THEN
        regular_hours := ROUND(net_minutes / 60.0, 2);
        overtime_hours := 0;
    ELSE
        regular_hours := ROUND(daily_regular_limit / 60.0, 2);
        overtime_hours := ROUND((net_minutes - daily_regular_limit) / 60.0, 2);
    END IF;
    
    total_hours := ROUND(net_minutes / 60.0, 2);
    
    RETURN NEXT;
END;
$$ LANGUAGE plpgsql;

-- Insert sample payroll period
INSERT INTO payroll_periods (period_name, start_date, end_date, created_by) VALUES
('December 2024 - Week 1', '2024-12-01', '2024-12-07', 1),
('December 2024 - Week 2', '2024-12-08', '2024-12-14', 1)
ON CONFLICT DO NOTHING;

-- Trigger to update timesheet summaries when time entries change
CREATE OR REPLACE FUNCTION update_timesheet_summary()
RETURNS TRIGGER AS $$
BEGIN
    -- This would contain logic to recalculate timesheet summaries
    -- when time entries are inserted, updated, or deleted
    RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_timesheet_summary
    AFTER INSERT OR UPDATE OR DELETE ON time_entries
    FOR EACH ROW EXECUTE FUNCTION update_timesheet_summary();
