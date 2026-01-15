-- Create incident categories table
CREATE TABLE IF NOT EXISTS incident_categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    color VARCHAR(7) DEFAULT '#6b7280', -- Hex color for UI
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create incidents table
CREATE TABLE IF NOT EXISTS incidents (
    id SERIAL PRIMARY KEY,
    incident_number VARCHAR(50) UNIQUE NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    category_id INTEGER REFERENCES incident_categories(id),
    priority VARCHAR(20) NOT NULL CHECK (priority IN ('low', 'medium', 'high', 'critical')),
    status VARCHAR(20) NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'investigating', 'resolved', 'closed')),
    
    -- Location information
    site_id INTEGER REFERENCES sites(id),
    location_details TEXT,
    gps_latitude DECIMAL(10, 8),
    gps_longitude DECIMAL(11, 8),
    
    -- Personnel information
    reported_by INTEGER REFERENCES employees(id),
    assigned_to INTEGER REFERENCES employees(id),
    assignment_id INTEGER REFERENCES assignments(id),
    
    -- Timing
    incident_time TIMESTAMP NOT NULL,
    reported_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    resolved_time TIMESTAMP,
    
    -- Additional details
    witnesses TEXT,
    actions_taken TEXT,
    follow_up_required BOOLEAN DEFAULT false,
    client_notified BOOLEAN DEFAULT false,
    police_notified BOOLEAN DEFAULT false,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create incident attachments table for photos/videos
CREATE TABLE IF NOT EXISTS incident_attachments (
    id SERIAL PRIMARY KEY,
    incident_id INTEGER REFERENCES incidents(id) ON DELETE CASCADE,
    file_name VARCHAR(255) NOT NULL,
    file_type VARCHAR(50) NOT NULL, -- 'image' or 'video'
    file_url TEXT NOT NULL,
    file_size INTEGER,
    uploaded_by INTEGER REFERENCES employees(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert default incident categories
INSERT INTO incident_categories (name, description, color) VALUES
('Security Breach', 'Unauthorized access or security violations', '#ef4444'),
('Theft/Vandalism', 'Property damage or theft incidents', '#f97316'),
('Medical Emergency', 'Health-related incidents requiring attention', '#dc2626'),
('Fire/Safety', 'Fire alarms, safety hazards, or evacuations', '#ea580c'),
('Suspicious Activity', 'Unusual behavior or potential threats', '#eab308'),
('Equipment Issue', 'Security equipment malfunctions', '#6366f1'),
('Visitor Issue', 'Problems with visitors or access control', '#8b5cf6'),
('Other', 'Miscellaneous incidents not covered above', '#6b7280')
ON CONFLICT (name) DO NOTHING;

-- Add indexes for performance
CREATE INDEX IF NOT EXISTS idx_incidents_site_id ON incidents(site_id);
CREATE INDEX IF NOT EXISTS idx_incidents_reported_by ON incidents(reported_by);
CREATE INDEX IF NOT EXISTS idx_incidents_status ON incidents(status);
CREATE INDEX IF NOT EXISTS idx_incidents_priority ON incidents(priority);
CREATE INDEX IF NOT EXISTS idx_incidents_incident_time ON incidents(incident_time);
CREATE INDEX IF NOT EXISTS idx_incident_attachments_incident_id ON incident_attachments(incident_id);

-- Function to generate incident numbers
CREATE OR REPLACE FUNCTION generate_incident_number()
RETURNS TEXT AS $$
DECLARE
    year_part TEXT;
    sequence_part TEXT;
    next_number INTEGER;
BEGIN
    year_part := EXTRACT(YEAR FROM CURRENT_DATE)::TEXT;
    
    SELECT COALESCE(MAX(CAST(SUBSTRING(incident_number FROM 6) AS INTEGER)), 0) + 1
    INTO next_number
    FROM incidents
    WHERE incident_number LIKE year_part || '-%';
    
    sequence_part := LPAD(next_number::TEXT, 4, '0');
    
    RETURN year_part || '-' || sequence_part;
END;
$$ LANGUAGE plpgsql;
