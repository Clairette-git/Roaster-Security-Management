-- Create checkpoints table for location verification
CREATE TABLE IF NOT EXISTS checkpoints (
    id SERIAL PRIMARY KEY,
    site_id INTEGER REFERENCES sites(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    checkpoint_type VARCHAR(50) NOT NULL CHECK (checkpoint_type IN ('qr_code', 'nfc', 'gps')),
    qr_code VARCHAR(255), -- QR code data
    nfc_tag_id VARCHAR(255), -- NFC tag identifier
    gps_latitude DECIMAL(10, 8), -- GPS coordinates
    gps_longitude DECIMAL(11, 8),
    gps_radius INTEGER DEFAULT 50, -- Acceptable radius in meters
    is_required BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create checkpoint_scans table to track when guards scan checkpoints
CREATE TABLE IF NOT EXISTS checkpoint_scans (
    id SERIAL PRIMARY KEY,
    checkpoint_id INTEGER REFERENCES checkpoints(id) ON DELETE CASCADE,
    employee_id INTEGER REFERENCES employees(id) ON DELETE CASCADE,
    assignment_id INTEGER REFERENCES assignments(id) ON DELETE CASCADE,
    scan_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    scan_type VARCHAR(50) NOT NULL,
    gps_latitude DECIMAL(10, 8), -- Actual scan location
    gps_longitude DECIMAL(11, 8),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Add indexes for performance
CREATE INDEX IF NOT EXISTS idx_checkpoints_site_id ON checkpoints(site_id);
CREATE INDEX IF NOT EXISTS idx_checkpoint_scans_checkpoint_id ON checkpoint_scans(checkpoint_id);
CREATE INDEX IF NOT EXISTS idx_checkpoint_scans_employee_id ON checkpoint_scans(employee_id);
CREATE INDEX IF NOT EXISTS idx_checkpoint_scans_assignment_id ON checkpoint_scans(assignment_id);
CREATE INDEX IF NOT EXISTS idx_checkpoint_scans_scan_time ON checkpoint_scans(scan_time);
