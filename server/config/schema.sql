-- ============================================================
-- MANA LORRY - Complete MySQL Database Schema
-- Production Ready | Normalized | All Tables
-- ============================================================

SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS activity_logs;
DROP TABLE IF EXISTS notifications;
DROP TABLE IF EXISTS expenses;
DROP TABLE IF EXISTS maintenance;
DROP TABLE IF EXISTS fuel;
DROP TABLE IF EXISTS payments;
DROP TABLE IF EXISTS trips;
DROP TABLE IF EXISTS bookings;
DROP TABLE IF EXISTS customers;
DROP TABLE IF EXISTS drivers;
DROP TABLE IF EXISTS lorries;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS role_permissions;
DROP TABLE IF EXISTS permissions;
DROP TABLE IF EXISTS roles;
DROP TABLE IF EXISTS languages;
SET FOREIGN_KEY_CHECKS = 1;

-- 1. Languages
CREATE TABLE languages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  code VARCHAR(10) NOT NULL UNIQUE,
  name VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Roles
CREATE TABLE roles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE,
  description VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Permissions
CREATE TABLE permissions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  description VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Role Permissions
CREATE TABLE role_permissions (
  role_id INT NOT NULL,
  permission_id INT NOT NULL,
  PRIMARY KEY (role_id, permission_id),
  FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE,
  FOREIGN KEY (permission_id) REFERENCES permissions(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Users
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role_id INT NOT NULL,
  full_name VARCHAR(150) NOT NULL,
  email VARCHAR(150) UNIQUE,
  phone VARCHAR(20),
  status ENUM('active','inactive') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE RESTRICT,
  INDEX idx_username (username),
  INDEX idx_role (role_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. Drivers
CREATE TABLE drivers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  full_name VARCHAR(150) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  email VARCHAR(150),
  license_number VARCHAR(100) NOT NULL UNIQUE,
  license_expiry DATE,
  address TEXT,
  photo_url VARCHAR(255),
  license_copy_url VARCHAR(255),
  status ENUM('active','inactive','on_trip','suspended') DEFAULT 'active',
  salary DECIMAL(10,2) DEFAULT 0.00,
  attendance_status ENUM('present','absent','leave') DEFAULT 'present',
  emergency_contact VARCHAR(20),
  blood_group VARCHAR(10),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_driver_status (status),
  INDEX idx_driver_license (license_number)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. Lorries
CREATE TABLE lorries (
  id INT AUTO_INCREMENT PRIMARY KEY,
  vehicle_no VARCHAR(50) NOT NULL UNIQUE,
  model VARCHAR(100) NOT NULL,
  make VARCHAR(100),
  year INT,
  capacity DECIMAL(8,2) NOT NULL,
  fuel_type ENUM('diesel','petrol','cng','electric') DEFAULT 'diesel',
  insurance_policy_no VARCHAR(100),
  insurance_expiry DATE,
  fitness_expiry DATE,
  pollution_expiry DATE,
  rc_number VARCHAR(100),
  status ENUM('available','running','maintenance') DEFAULT 'available',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_vehicle_no (vehicle_no),
  INDEX idx_lorry_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. Customers
CREATE TABLE customers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(150) NOT NULL,
  company_name VARCHAR(150),
  phone VARCHAR(20) NOT NULL,
  email VARCHAR(150),
  address TEXT,
  gst_number VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_customer_phone (phone)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 9. Bookings
CREATE TABLE bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_id INT NOT NULL,
  source VARCHAR(255) NOT NULL,
  destination VARCHAR(255) NOT NULL,
  distance DECIMAL(8,2),
  cargo_type VARCHAR(100),
  cargo_weight DECIMAL(8,2),
  booking_date DATE NOT NULL,
  trip_date DATE NOT NULL,
  status ENUM('pending','approved','rejected','assigned') DEFAULT 'pending',
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE,
  INDEX idx_booking_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 10. Trips
CREATE TABLE trips (
  id INT AUTO_INCREMENT PRIMARY KEY,
  booking_id INT,
  driver_id INT NOT NULL,
  lorry_id INT NOT NULL,
  source VARCHAR(255) NOT NULL,
  destination VARCHAR(255) NOT NULL,
  distance DECIMAL(8,2),
  trip_date DATE NOT NULL,
  estimated_arrival DATETIME,
  actual_arrival DATETIME,
  status ENUM('pending','running','completed','cancelled') DEFAULT 'pending',
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE SET NULL,
  FOREIGN KEY (driver_id) REFERENCES drivers(id) ON DELETE RESTRICT,
  FOREIGN KEY (lorry_id) REFERENCES lorries(id) ON DELETE RESTRICT,
  INDEX idx_trip_status (status),
  INDEX idx_trip_date (trip_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 11. Payments
CREATE TABLE payments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  trip_id INT,
  booking_id INT,
  customer_id INT NOT NULL,
  amount DECIMAL(12,2) NOT NULL,
  payment_date DATE NOT NULL,
  payment_method ENUM('cash','bank_transfer','upi','cheque') DEFAULT 'cash',
  status ENUM('pending','completed') DEFAULT 'pending',
  invoice_no VARCHAR(100),
  receipt_no VARCHAR(100),
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE SET NULL,
  FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE SET NULL,
  FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE RESTRICT,
  INDEX idx_payment_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 12. Fuel
CREATE TABLE fuel (
  id INT AUTO_INCREMENT PRIMARY KEY,
  lorry_id INT NOT NULL,
  trip_id INT,
  driver_id INT,
  litres DECIMAL(8,2) NOT NULL,
  cost_per_litre DECIMAL(6,2) NOT NULL,
  total_cost DECIMAL(10,2) NOT NULL,
  odometer_reading DECIMAL(10,2),
  entry_date DATE NOT NULL,
  fuel_station VARCHAR(150),
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (lorry_id) REFERENCES lorries(id) ON DELETE CASCADE,
  FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE SET NULL,
  FOREIGN KEY (driver_id) REFERENCES drivers(id) ON DELETE SET NULL,
  INDEX idx_fuel_date (entry_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 13. Maintenance
CREATE TABLE maintenance (
  id INT AUTO_INCREMENT PRIMARY KEY,
  lorry_id INT NOT NULL,
  service_date DATE NOT NULL,
  service_type ENUM('routine','repair','inspection','insurance','fitness','pollution') DEFAULT 'routine',
  description TEXT,
  cost DECIMAL(10,2) DEFAULT 0.00,
  vendor_name VARCHAR(150),
  next_service_date DATE,
  status ENUM('scheduled','completed','cancelled') DEFAULT 'scheduled',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (lorry_id) REFERENCES lorries(id) ON DELETE CASCADE,
  INDEX idx_maint_status (status),
  INDEX idx_maint_date (service_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 14. Expenses
CREATE TABLE expenses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  category ENUM('fuel','maintenance','salary','toll','driver_allowance','repairs','other') NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  expense_date DATE NOT NULL,
  description TEXT,
  lorry_id INT,
  trip_id INT,
  driver_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (lorry_id) REFERENCES lorries(id) ON DELETE SET NULL,
  FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE SET NULL,
  FOREIGN KEY (driver_id) REFERENCES drivers(id) ON DELETE SET NULL,
  INDEX idx_expense_date (expense_date),
  INDEX idx_expense_category (category)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 15. Notifications
CREATE TABLE notifications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  title VARCHAR(150) NOT NULL,
  message TEXT NOT NULL,
  type ENUM('info','warning','success','danger') DEFAULT 'info',
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_notif_read (is_read)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 16. Activity Logs
CREATE TABLE activity_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  action VARCHAR(255) NOT NULL,
  module VARCHAR(100),
  details TEXT,
  ip_address VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_log_module (module)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- SEED DATA
-- ============================================================

INSERT INTO languages (code, name) VALUES ('en','English'), ('te','Telugu');

INSERT INTO roles (id, name, description) VALUES
(1,'admin','Fleet Administrator - Full Access'),
(2,'driver','Lorry Driver'),
(3,'cleaner','Vehicle Cleaner'),
(4,'customer','Logistics Customer'),
(5,'super_admin','System Super Administrator');

INSERT INTO permissions (id, name, description) VALUES
(1,'manage_drivers','Manage Driver Records'),
(2,'manage_lorries','Manage Lorry Records'),
(3,'manage_trips','Manage Trip Records'),
(4,'manage_bookings','Manage Booking Records'),
(5,'manage_customers','Manage Customer Records'),
(6,'manage_payments','Manage Payment Records'),
(7,'manage_fuel','Manage Fuel Records'),
(8,'manage_maintenance','Manage Maintenance Records'),
(9,'manage_expenses','Manage Expense Records'),
(10,'view_reports','View and Download Reports'),
(11,'manage_settings','Manage System Settings');

-- Admin gets all permissions
INSERT INTO role_permissions (role_id, permission_id) VALUES
(1,1),(1,2),(1,3),(1,4),(1,5),(1,6),(1,7),(1,8),(1,9),(1,10),(1,11);
-- Driver gets trip + fuel
INSERT INTO role_permissions (role_id, permission_id) VALUES (2,3),(2,7);
-- Cleaner gets maintenance
INSERT INTO role_permissions (role_id, permission_id) VALUES (3,8);

-- Users (admin123 hashed, driver123 hashed)
INSERT INTO users (username, password, role_id, full_name, email, phone, status) VALUES
('admin','$2b$10$Vy/y9iJI.bKNqdlemqiWQ.B6vEbwffMd.SMia2E8dkFZU0aF99Bj2',1,'Main Administrator','admin@manalorry.com','9876543210','active'),
('driver1','$2b$10$X6LzPVyg307/aXLgBbN7deBqcSzPXRfk6w975BeUmOtxV4iIAVubq',2,'Sathish Kumar','sathish@manalorry.com','9753743219','active'),
('driver2','$2b$10$X6LzPVyg307/aXLgBbN7deBqcSzPXRfk6w975BeUmOtxV4iIAVubq',2,'Ramesh Rao','ramesh@manalorry.com','9900112233','active'),
('cleaner1','$2b$10$X6LzPVyg307/aXLgBbN7deBqcSzPXRfk6w975BeUmOtxV4iIAVubq',3,'Raju Cleaner','raju@manalorry.com','9988776655','active');

-- Drivers
INSERT INTO drivers (user_id,full_name,phone,email,license_number,license_expiry,address,status,salary,blood_group,emergency_contact) VALUES
(2,'Sathish Kumar','9753743219','sathish@manalorry.com','AP12 20230001234','2028-12-31','Kukatpally, Hyderabad','active',25000.00,'B+','9000111222'),
(3,'Ramesh Rao','9900112233','ramesh@manalorry.com','KA51 20220009876','2029-06-30','Whitefield, Bangalore','active',24000.00,'O+','9000333444'),
(NULL,'Mahesh Naidu','9811223344',NULL,'TS07 20210005678','2027-03-15','Warangal, Telangana','active',22000.00,'A+','9000555666');

-- Lorries
INSERT INTO lorries (vehicle_no,model,make,year,capacity,fuel_type,insurance_policy_no,insurance_expiry,fitness_expiry,pollution_expiry,rc_number,status) VALUES
('AP16TJ1234','Signa 4825.TK','Tata Motors',2022,48.00,'diesel','HDFC-INS-2024-001','2027-05-15','2027-08-20','2026-11-10','AP16RC1234','available'),
('KA03MM5678','Ecomet 1615','Ashok Leyland',2021,16.00,'diesel','ICICI-INS-2024-002','2027-03-10','2027-04-18','2026-10-05','KA03RC5678','running'),
('TS09UA9012','Blazo X 35','Mahindra Trucks',2023,35.00,'diesel','BAJAJ-INS-2024-003','2026-12-01','2027-01-15','2026-09-20','TS09RC9012','maintenance'),
('AP28KL3456','Prima 4028.S','Tata Motors',2020,40.00,'diesel','LIC-INS-2024-004','2027-07-22','2027-09-10','2026-12-15','AP28RC3456','available');

-- Customers
INSERT INTO customers (full_name,company_name,phone,email,address,gst_number) VALUES
('Anil Reddy','Reddy Logistics Corp','9000123456','anil@reddylogistics.com','Gachibowli, Hyderabad','37AAAAA0000A1Z1'),
('Venkat Rao','Venkata Enterprises','8000654321','venkat@venkatent.com','Whitefield, Bangalore','29BBBBB1111B2Z2'),
('Suresh Babu','Sri Balaji Traders','7777888999','suresh@balaji.com','Vijayawada, AP','37CCCCC2222C3Z3');

-- Bookings
INSERT INTO bookings (customer_id,source,destination,distance,cargo_type,cargo_weight,booking_date,trip_date,status) VALUES
(1,'Hyderabad','Chennai',630.00,'FMCG Goods',20.00,'2026-07-10','2026-07-18','approved'),
(2,'Bangalore','Kadapa',260.00,'Electronics',8.00,'2026-07-12','2026-07-19','approved'),
(3,'Vijayawada','Vizag',340.00,'Steel Pipes',35.00,'2026-07-14','2026-07-20','pending');

-- Trips
INSERT INTO trips (booking_id,driver_id,lorry_id,source,destination,distance,trip_date,estimated_arrival,status) VALUES
(1,1,1,'Hyderabad','Chennai',630.00,'2026-07-18','2026-07-19 18:00:00','running'),
(2,2,2,'Bangalore','Kadapa',260.00,'2026-07-19','2026-07-20 04:00:00','pending'),
(NULL,3,4,'Warangal','Hyderabad',160.00,'2026-07-17','2026-07-17 14:00:00','completed');

-- Payments
INSERT INTO payments (trip_id,customer_id,amount,payment_date,payment_method,status,invoice_no) VALUES
(1,1,45000.00,'2026-07-18','bank_transfer','pending','INV-2026-001'),
(2,2,18000.00,'2026-07-19','cash','pending','INV-2026-002'),
(3,3,12000.00,'2026-07-17','upi','completed','INV-2026-003');

-- Fuel
INSERT INTO fuel (lorry_id,trip_id,driver_id,litres,cost_per_litre,total_cost,odometer_reading,entry_date,fuel_station) VALUES
(1,1,1,120.00,94.50,11340.00,45230.00,'2026-07-18','HP Petrol Pump, Hyderabad'),
(2,2,2,60.00,94.50,5670.00,32100.00,'2026-07-19','Indian Oil, Bangalore'),
(4,3,3,40.00,94.50,3780.00,28900.00,'2026-07-17','BPCL Pump, Warangal');

-- Maintenance
INSERT INTO maintenance (lorry_id,service_date,service_type,description,cost,vendor_name,next_service_date,status) VALUES
(3,'2026-07-15','repair','Engine overhaul and oil change',15000.00,'Sri Venkateshwara Auto Works','2026-10-15','completed'),
(1,'2026-08-01','routine','Regular service - 45000km',5000.00,'Tata Authorized Service','2026-11-01','scheduled'),
(2,'2026-07-20','inspection','Fitness certificate renewal',2000.00,'RTO Inspection Center','2027-07-20','scheduled');

-- Expenses
INSERT INTO expenses (category,amount,expense_date,description,lorry_id,trip_id,driver_id) VALUES
('fuel',11340.00,'2026-07-18','Fuel for Hyderabad-Chennai trip',1,1,1),
('fuel',5670.00,'2026-07-19','Fuel for Bangalore-Kadapa trip',2,2,2),
('maintenance',15000.00,'2026-07-15','Engine repair TS09UA9012',3,NULL,NULL),
('toll',1200.00,'2026-07-18','Toll charges Hyderabad-Chennai NH44',1,1,1),
('driver_allowance',500.00,'2026-07-18','Driver daily allowance',NULL,1,1),
('salary',25000.00,'2026-07-01','July salary - Sathish Kumar',NULL,NULL,1);

-- Notifications (for admin user id=1)
INSERT INTO notifications (user_id,title,message,type,is_read) VALUES
(1,'License Expiry Alert','Sathish Kumar license expires on 2028-12-31','warning',0),
(1,'Trip Started','Trip TR001 from Hyderabad to Chennai has started','info',0),
(1,'Payment Received','Payment of ₹12,000 received for Trip TR003','success',1),
(1,'Maintenance Due','TS09UA9012 is due for service in August 2026','warning',0);
