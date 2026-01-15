-- Create clients table
CREATE TABLE IF NOT EXISTS clients (
    id SERIAL PRIMARY KEY,
    company_name VARCHAR(255) NOT NULL,
    contact_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(50),
    address TEXT,
    
    -- Portal access
    portal_username VARCHAR(100) UNIQUE,
    portal_password_hash VARCHAR(255),
    is_portal_active BOOLEAN DEFAULT true,
    last_login TIMESTAMP,
    
    -- Preferences
    timezone VARCHAR(50) DEFAULT 'UTC',
    notification_preferences JSONB DEFAULT '{"email": true, "sms": false, "incidents": true, "reports": true}',
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create client_sites table to link clients with their sites
CREATE TABLE IF NOT EXISTS client_sites (
    id SERIAL PRIMARY KEY,
    client_id INTEGER REFERENCES clients(id) ON DELETE CASCADE,
    site_id INTEGER REFERENCES sites(id) ON DELETE CASCADE,
    access_level VARCHAR(50) DEFAULT 'read' CHECK (access_level IN ('read', 'write', 'admin')),
    is_primary_contact BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(client_id, site_id)
);

-- Create client reports table for scheduled and custom reports
CREATE TABLE IF NOT EXISTS client_reports (
    id SERIAL PRIMARY KEY,
    client_id INTEGER REFERENCES clients(id) ON DELETE CASCADE,
    report_name VARCHAR(255) NOT NULL,
    report_type VARCHAR(100) NOT NULL, -- 'daily', 'weekly', 'monthly', 'incident', 'custom'
    
    -- Report configuration
    site_ids INTEGER[], -- Array of site IDs to include
    report_sections JSONB DEFAULT '["guard_activity", "incidents", "checkpoints", "attendance"]',
    date_range_days INTEGER DEFAULT 7,
    
    -- Scheduling
    is_scheduled BOOLEAN DEFAULT false,
    schedule_frequency VARCHAR(50), -- 'daily', 'weekly', 'monthly'
    schedule_day_of_week INTEGER, -- 0-6 for weekly reports
    schedule_day_of_month INTEGER, -- 1-31 for monthly reports
    schedule_time TIME DEFAULT '09:00:00',
    
    -- Delivery
    delivery_method VARCHAR(50) DEFAULT 'email' CHECK (delivery_method IN ('email', 'portal', 'both')),
    email_recipients TEXT[], -- Array of email addresses
    
    -- Status
    is_active BOOLEAN DEFAULT true,
    last_generated TIMESTAMP,
    next_generation TIMESTAMP,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create client notifications table for portal notifications
CREATE TABLE IF NOT EXISTS client_notifications (
    id SERIAL PRIMARY KEY,
    client_id INTEGER REFERENCES clients(id) ON DELETE CASCADE,
    notification_type VARCHAR(100) NOT NULL, -- 'incident', 'report', 'system', 'alert'
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    
    -- Related data
    incident_id INTEGER REFERENCES incidents(id),
    site_id INTEGER REFERENCES sites(id),
    
    -- Status
    is_read BOOLEAN DEFAULT false,
    read_at TIMESTAMP,
    priority VARCHAR(20) DEFAULT 'normal' CHECK (priority IN ('low', 'normal', 'high', 'urgent')),
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create client activity log for audit trail
CREATE TABLE IF NOT EXISTS client_activity_log (
    id SERIAL PRIMARY KEY,
    client_id INTEGER REFERENCES clients(id) ON DELETE CASCADE,
    activity_type VARCHAR(100) NOT NULL, -- 'login', 'logout', 'view_report', 'download', 'message'
    description TEXT,
    ip_address INET,
    user_agent TEXT,
    
    -- Related data
    site_id INTEGER REFERENCES sites(id),
    report_id INTEGER REFERENCES client_reports(id),
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Add indexes for performance
CREATE INDEX IF NOT EXISTS idx_clients_email ON clients(email);
CREATE INDEX IF NOT EXISTS idx_clients_portal_username ON clients(portal_username);
CREATE INDEX IF NOT EXISTS idx_client_sites_client_id ON client_sites(client_id);
CREATE INDEX IF NOT EXISTS idx_client_sites_site_id ON client_sites(site_id);
CREATE INDEX IF NOT EXISTS idx_client_reports_client_id ON client_reports(client_id);
CREATE INDEX IF NOT EXISTS idx_client_notifications_client_id ON client_notifications(client_id);
CREATE INDEX IF NOT EXISTS idx_client_notifications_is_read ON client_notifications(is_read);
CREATE INDEX IF NOT EXISTS idx_client_activity_log_client_id ON client_activity_log(client_id);

-- Update sites table to add client_id reference
ALTER TABLE sites ADD COLUMN IF NOT EXISTS primary_client_id INTEGER REFERENCES clients(id);

-- Insert sample client data
INSERT INTO clients (company_name, contact_name, email, phone, portal_username, portal_password_hash) VALUES
('Acme Corporation', 'John Smith', 'john.smith@acme.com', '+1-555-0123', 'acme_admin', '$2b$10$example_hash'),
('TechStart Inc', 'Sarah Johnson', 'sarah@techstart.com', '+1-555-0456', 'techstart_admin', '$2b$10$example_hash'),
('Global Retail Ltd', 'Mike Wilson', 'mike.wilson@globalretail.com', '+1-555-0789', 'retail_admin', '$2b$10$example_hash')
ON CONFLICT (email) DO NOTHING;

-- Link clients to sites
INSERT INTO client_sites (client_id, site_id, access_level, is_primary_contact) VALUES
(1, 1, 'admin', true),
(2, 2, 'admin', true),
(3, 3, 'admin', true)
ON CONFLICT (client_id, site_id) DO NOTHING;

-- Create sample reports
INSERT INTO client_reports (client_id, report_name, report_type, site_ids, is_scheduled, schedule_frequency, delivery_method) VALUES
(1, 'Daily Security Summary', 'daily', ARRAY[1], true, 'daily', 'email'),
(2, 'Weekly Operations Report', 'weekly', ARRAY[2], true, 'weekly', 'both'),
(3, 'Monthly Security Analysis', 'monthly', ARRAY[3], true, 'monthly', 'portal')
ON CONFLICT DO NOTHING;

-- Create sample notifications
INSERT INTO client_notifications (client_id, notification_type, title, message, priority) VALUES
(1, 'incident', 'Security Incident Reported', 'A security incident has been reported at your facility. Please review the details in your portal.', 'high'),
(2, 'report', 'Weekly Report Available', 'Your weekly security report is now available for download.', 'normal'),
(3, 'system', 'System Maintenance Notice', 'Scheduled maintenance will occur tonight from 2 AM to 4 AM.', 'low')
ON CONFLICT DO NOTHING;

-- Function to generate client dashboard data
CREATE OR REPLACE FUNCTION get_client_dashboard_data(p_client_id INTEGER, p_days INTEGER DEFAULT 7)
RETURNS TABLE(
    total_incidents INTEGER,
    active_guards INTEGER,
    completed_checkpoints INTEGER,
    total_hours DECIMAL(8,2),
    recent_incidents JSONB,
    guard_activity JSONB
) AS $$
BEGIN
    -- This would contain complex queries to aggregate dashboard data
    -- For now, returning sample data structure
    total_incidents := 5;
    active_guards := 8;
    completed_checkpoints := 156;
    total_hours := 320.5;
    recent_incidents := '[]'::jsonb;
    guard_activity := '[]'::jsonb;
    
    RETURN NEXT;
END;
$$ LANGUAGE plpgsql;
