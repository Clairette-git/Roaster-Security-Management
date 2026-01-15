-- Create message threads table for organizing conversations
CREATE TABLE IF NOT EXISTS message_threads (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255),
    thread_type VARCHAR(50) NOT NULL CHECK (thread_type IN ('direct', 'group', 'broadcast', 'incident')),
    created_by INTEGER REFERENCES employees(id),
    incident_id INTEGER REFERENCES incidents(id), -- For incident-related threads
    site_id INTEGER REFERENCES sites(id), -- For site-specific threads
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create messages table
CREATE TABLE IF NOT EXISTS messages (
    id SERIAL PRIMARY KEY,
    thread_id INTEGER REFERENCES message_threads(id) ON DELETE CASCADE,
    sender_id INTEGER REFERENCES employees(id),
    message_text TEXT NOT NULL,
    message_type VARCHAR(50) DEFAULT 'text' CHECK (message_type IN ('text', 'image', 'file', 'location', 'alert')),
    priority VARCHAR(20) DEFAULT 'normal' CHECK (priority IN ('low', 'normal', 'high', 'urgent')),
    
    -- For location messages
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    
    -- For file/image messages
    attachment_url TEXT,
    attachment_name VARCHAR(255),
    
    -- Message status
    is_read BOOLEAN DEFAULT false,
    is_deleted BOOLEAN DEFAULT false,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create thread participants table for managing who's in each conversation
CREATE TABLE IF NOT EXISTS thread_participants (
    id SERIAL PRIMARY KEY,
    thread_id INTEGER REFERENCES message_threads(id) ON DELETE CASCADE,
    employee_id INTEGER REFERENCES employees(id) ON DELETE CASCADE,
    role VARCHAR(50) DEFAULT 'member' CHECK (role IN ('admin', 'moderator', 'member')),
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_read_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_muted BOOLEAN DEFAULT false,
    UNIQUE(thread_id, employee_id)
);

-- Create broadcast notifications table for system-wide alerts
CREATE TABLE IF NOT EXISTS broadcast_notifications (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    notification_type VARCHAR(50) NOT NULL CHECK (notification_type IN ('info', 'warning', 'alert', 'emergency')),
    priority VARCHAR(20) NOT NULL CHECK (priority IN ('low', 'normal', 'high', 'critical')),
    
    -- Targeting
    target_type VARCHAR(50) NOT NULL CHECK (target_type IN ('all', 'site', 'role', 'specific')),
    target_site_id INTEGER REFERENCES sites(id),
    target_role VARCHAR(100), -- 'guard', 'supervisor', 'manager', etc.
    
    -- Scheduling
    send_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP,
    
    -- Status
    is_sent BOOLEAN DEFAULT false,
    sent_at TIMESTAMP,
    sent_by INTEGER REFERENCES employees(id),
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create notification recipients table to track who received what
CREATE TABLE IF NOT EXISTS notification_recipients (
    id SERIAL PRIMARY KEY,
    notification_id INTEGER REFERENCES broadcast_notifications(id) ON DELETE CASCADE,
    employee_id INTEGER REFERENCES employees(id) ON DELETE CASCADE,
    is_read BOOLEAN DEFAULT false,
    read_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(notification_id, employee_id)
);

-- Create emergency alerts table for critical situations
CREATE TABLE IF NOT EXISTS emergency_alerts (
    id SERIAL PRIMARY KEY,
    alert_type VARCHAR(100) NOT NULL, -- 'panic_button', 'medical', 'fire', 'security_breach'
    title VARCHAR(255) NOT NULL,
    description TEXT,
    location_description TEXT,
    
    -- Location data
    site_id INTEGER REFERENCES sites(id),
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    
    -- Personnel
    triggered_by INTEGER REFERENCES employees(id),
    assigned_to INTEGER REFERENCES employees(id),
    
    -- Status
    status VARCHAR(50) DEFAULT 'active' CHECK (status IN ('active', 'responding', 'resolved', 'false_alarm')),
    resolved_at TIMESTAMP,
    resolved_by INTEGER REFERENCES employees(id),
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Add indexes for performance
CREATE INDEX IF NOT EXISTS idx_messages_thread_id ON messages(thread_id);
CREATE INDEX IF NOT EXISTS idx_messages_sender_id ON messages(sender_id);
CREATE INDEX IF NOT EXISTS idx_messages_created_at ON messages(created_at);
CREATE INDEX IF NOT EXISTS idx_thread_participants_thread_id ON thread_participants(thread_id);
CREATE INDEX IF NOT EXISTS idx_thread_participants_employee_id ON thread_participants(employee_id);
CREATE INDEX IF NOT EXISTS idx_broadcast_notifications_target_site_id ON broadcast_notifications(target_site_id);
CREATE INDEX IF NOT EXISTS idx_notification_recipients_employee_id ON notification_recipients(employee_id);
CREATE INDEX IF NOT EXISTS idx_emergency_alerts_site_id ON emergency_alerts(site_id);
CREATE INDEX IF NOT EXISTS idx_emergency_alerts_status ON emergency_alerts(status);

-- Insert some sample data
INSERT INTO message_threads (title, thread_type, created_by) VALUES
('General Security Updates', 'broadcast', 1),
('Night Shift Coordination', 'group', 1),
('Site A Security Team', 'group', 1)
ON CONFLICT DO NOTHING;

INSERT INTO broadcast_notifications (title, message, notification_type, priority, target_type, sent_by) VALUES
('System Maintenance Tonight', 'The security system will undergo maintenance from 2 AM to 4 AM. Please use backup procedures.', 'info', 'normal', 'all', 1),
('Weather Alert', 'Severe weather expected. Increase patrols and secure outdoor equipment.', 'warning', 'high', 'all', 1)
ON CONFLICT DO NOTHING;
