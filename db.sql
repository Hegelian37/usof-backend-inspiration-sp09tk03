CREATE DATABASE IF NOT EXISTS ucode_web;
USE ucode_web;

/* 
    You can apply this file (as root) to create a database for testing.

    To set user as admin, do:
        UPDATE users
        SET status = 'admin'
        WHERE id = 1;
*/

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    login VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    status ENUM('admin', 'user') NOT NULL DEFAULT 'user'
);
