-- =====================================================================
-- Smart Event Management & Seat Booking System (SEMS) — Database Schema
-- Run this entire file in MySQL Workbench (or `mysql -u root -p < schema.sql`)
-- =====================================================================

CREATE DATABASE IF NOT EXISTS sems_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE sems_db;

-- ---------------------------------------------------------------------
-- USERS
-- ---------------------------------------------------------------------
CREATE TABLE users (
  user_id     INT AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(150) NOT NULL,
  email       VARCHAR(150) NOT NULL UNIQUE,
  phone       VARCHAR(20),
  password    VARCHAR(255) NOT NULL,
  role        ENUM('user','admin') NOT NULL DEFAULT 'user',
  status      ENUM('active','disabled') NOT NULL DEFAULT 'active',
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ---------------------------------------------------------------------
-- EVENTS
-- ---------------------------------------------------------------------
CREATE TABLE events (
  event_id              INT AUTO_INCREMENT PRIMARY KEY,
  title                 VARCHAR(200) NOT NULL,
  description           TEXT,
  category              VARCHAR(100),
  venue                 VARCHAR(200),
  event_date            DATE NOT NULL,
  start_time            TIME,
  end_time              TIME,
  registration_deadline DATE,
  banner_image          VARCHAR(255),
  total_seats           INT NOT NULL,
  available_seats       INT NOT NULL,
  status                ENUM('upcoming','ongoing','completed','cancelled') DEFAULT 'upcoming',
  created_by            INT,
  created_at            TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (created_by) REFERENCES users(user_id) ON DELETE SET NULL
);

-- ---------------------------------------------------------------------
-- SEATS  (one row per physical seat per event)
-- ---------------------------------------------------------------------
CREATE TABLE seats (
  seat_id     INT AUTO_INCREMENT PRIMARY KEY,
  event_id    INT NOT NULL,
  seat_number VARCHAR(10) NOT NULL,
  status      ENUM('Available','Booked') NOT NULL DEFAULT 'Available',
  FOREIGN KEY (event_id) REFERENCES events(event_id) ON DELETE CASCADE,
  UNIQUE KEY uniq_event_seat (event_id, seat_number)
);

-- ---------------------------------------------------------------------
-- BOOKINGS
-- ---------------------------------------------------------------------
CREATE TABLE bookings (
  booking_id        INT AUTO_INCREMENT PRIMARY KEY,
  user_id           INT NOT NULL,
  event_id          INT NOT NULL,
  seat_id           INT NOT NULL,
  booking_date      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  booking_status    ENUM('Booked','Cancelled') NOT NULL DEFAULT 'Booked',
  attendance_status ENUM('Present','Absent','Pending') NOT NULL DEFAULT 'Pending',
  FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
  FOREIGN KEY (event_id) REFERENCES events(event_id) ON DELETE CASCADE,
  FOREIGN KEY (seat_id) REFERENCES seats(seat_id) ON DELETE CASCADE
);

-- ---------------------------------------------------------------------
-- FEEDBACK
-- ---------------------------------------------------------------------
CREATE TABLE feedback (
  feedback_id INT AUTO_INCREMENT PRIMARY KEY,
  booking_id  INT,
  event_id    INT NOT NULL,
  user_id     INT NOT NULL,
  rating      TINYINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comments    TEXT,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (booking_id) REFERENCES bookings(booking_id) ON DELETE SET NULL,
  FOREIGN KEY (event_id) REFERENCES events(event_id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

-- ---------------------------------------------------------------------
-- NOTIFICATIONS
-- ---------------------------------------------------------------------
CREATE TABLE notifications (
  notification_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id          INT NOT NULL,
  message          VARCHAR(255) NOT NULL,
  is_read          TINYINT(1) NOT NULL DEFAULT 0,
  created_at       TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

-- ---------------------------------------------------------------------
-- ADMIN LOGS
-- ---------------------------------------------------------------------
CREATE TABLE admin_logs (
  log_id     INT AUTO_INCREMENT PRIMARY KEY,
  admin_id   INT NOT NULL,
  action     VARCHAR(255) NOT NULL,
  event_id   INT,
  booking_id INT,
  timestamp  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (admin_id) REFERENCES users(user_id) ON DELETE CASCADE,
  FOREIGN KEY (event_id) REFERENCES events(event_id) ON DELETE SET NULL,
  FOREIGN KEY (booking_id) REFERENCES bookings(booking_id) ON DELETE SET NULL
);

-- Helpful indexes
CREATE INDEX idx_events_date ON events(event_date);
CREATE INDEX idx_bookings_user ON bookings(user_id);
CREATE INDEX idx_bookings_event ON bookings(event_id);
CREATE INDEX idx_seats_event ON seats(event_id);
