CREATE DATABASE project_management;

USE project_management;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  password_hash VARCHAR(255),
  role ENUM('admin','manager','worker') DEFAULT 'worker',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150),
  description TEXT,
  start_date DATE,
  end_date DATE,
  status ENUM('planned','active','completed') DEFAULT 'planned',
  created_by INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE daily_reports (
  id INT AUTO_INCREMENT PRIMARY KEY,
  project_id INT,
  user_id INT,
  date DATE,
  work_description TEXT,
  weather VARCHAR(50),
  worker_count INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);