-- Sample data for Security Roster Management System
-- Inserts test employees, sites, shifts, and assignments

-- Insert sample employees
INSERT INTO employees (employee_id, first_name, last_name, email, phone, position, hire_date, hourly_rate, certifications) VALUES
('EMP001', 'John', 'Smith', 'john.smith@securityco.com', '555-0101', 'Security Guard', '2024-01-15', 18.50, ARRAY['Basic Security', 'CPR Certified']),
('EMP002', 'Sarah', 'Johnson', 'sarah.johnson@securityco.com', '555-0102', 'Senior Guard', '2023-08-20', 22.00, ARRAY['Basic Security', 'CPR Certified', 'Armed Security']),
('EMP003', 'Mike', 'Davis', 'mike.davis@securityco.com', '555-0103', 'Security Guard', '2024-02-01', 19.00, ARRAY['Basic Security']),
('EMP004', 'Lisa', 'Wilson', 'lisa.wilson@securityco.com', '555-0104', 'Supervisor', '2022-11-10', 25.00, ARRAY['Basic Security', 'CPR Certified', 'Management Training']),
('EMP005', 'David', 'Brown', 'david.brown@securityco.com', '555-0105', 'Security Guard', '2024-03-05', 18.50, ARRAY['Basic Security', 'First Aid']);

-- Insert sample sites
INSERT INTO sites (site_code, name, address, city, state, zip_code, contact_person, contact_phone, required_certifications) VALUES
('SITE001', 'Downtown Office Complex', '123 Business Ave', 'Metro City', 'CA', '90210', 'Tom Manager', '555-1001', ARRAY['Basic Security']),
('SITE002', 'Westside Shopping Mall', '456 Commerce Blvd', 'Metro City', 'CA', '90211', 'Jane Supervisor', '555-1002', ARRAY['Basic Security', 'CPR Certified']),
('SITE003', 'Industrial Warehouse District', '789 Industrial Way', 'Metro City', 'CA', '90212', 'Bob Foreman', '555-1003', ARRAY['Basic Security']),
('SITE004', 'Residential Community', '321 Peaceful Lane', 'Metro City', 'CA', '90213', 'Mary Coordinator', '555-1004', ARRAY['Basic Security']),
('SITE005', 'Corporate Headquarters', '654 Executive Dr', 'Metro City', 'CA', '90214', 'Steve Director', '555-1005', ARRAY['Basic Security', 'Armed Security']);

-- Insert sample shifts
INSERT INTO shifts (site_id, shift_name, start_time, end_time, days_of_week, required_guards, hourly_rate) VALUES
(1, 'Day Shift', '08:00:00', '16:00:00', ARRAY[1,2,3,4,5], 1, 20.00),
(1, 'Night Shift', '00:00:00', '08:00:00', ARRAY[1,2,3,4,5,6,0], 1, 22.00),
(2, 'Mall Day Shift', '10:00:00', '18:00:00', ARRAY[1,2,3,4,5,6,0], 2, 19.00),
(2, 'Mall Evening Shift', '18:00:00', '02:00:00', ARRAY[5,6], 1, 21.00),
(3, 'Warehouse Security', '18:00:00', '06:00:00', ARRAY[1,2,3,4,5], 1, 20.50),
(4, 'Community Patrol', '22:00:00', '06:00:00', ARRAY[1,2,3,4,5,6,0], 1, 19.50),
(5, 'Corporate Day', '07:00:00', '19:00:00', ARRAY[1,2,3,4,5], 1, 23.00);

-- Insert sample assignments for the current week
INSERT INTO assignments (employee_id, shift_id, assignment_date, status) VALUES
(1, 1, CURRENT_DATE, 'scheduled'),
(2, 2, CURRENT_DATE, 'scheduled'),
(3, 3, CURRENT_DATE, 'scheduled'),
(4, 4, CURRENT_DATE, 'scheduled'),
(5, 5, CURRENT_DATE, 'scheduled'),
(1, 1, CURRENT_DATE + INTERVAL '1 day', 'scheduled'),
(2, 7, CURRENT_DATE + INTERVAL '1 day', 'scheduled'),
(3, 3, CURRENT_DATE + INTERVAL '1 day', 'scheduled'),
(4, 6, CURRENT_DATE + INTERVAL '1 day', 'scheduled'),
(5, 5, CURRENT_DATE + INTERVAL '1 day', 'scheduled');
