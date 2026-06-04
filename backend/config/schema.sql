CREATE DATABASE IF NOT EXISTS store_rating_db;
USE store_rating_db;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(60) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    address VARCHAR(400) NOT NULL,
    role ENUM('Admin', 'User', 'StoreOwner') NOT NULL DEFAULT 'User',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS stores (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    address VARCHAR(400) NOT NULL,
    owner_id INT UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS ratings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    store_id INT NOT NULL,
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY unique_user_store (user_id, store_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (store_id) REFERENCES stores(id) ON DELETE CASCADE
);



SELECT id, name, email, role FROM users;
UPDATE users SET role = 'User' WHERE email = 'ruchaahire86@gmail.com';

-- --As admin
UPDATE users SET role = 'Admin' WHERE email = 'ruchaahire86@gmail.com';
UPDATE users SET role = 'Admin' WHERE id = 1;

-- As storeowner
USE store_rating_db;
UPDATE users SET role = 'StoreOwner' WHERE email = 'ruchaahire86@gmail.com';

UPDATE users SET role = 'StoreOwner' WHERE id = 1;


-- 1. Look up your user's exact primary key ID
SELECT id, name, email FROM users WHERE role = 'StoreOwner';

INSERT IGNORE INTO stores (id, name, email, address, owner_id, created_at, updated_at) 
VALUES (1, 'Lexa Premium Megastore', 'pune_outlet@lexa.com', 'MG Road, Camp, Pune, Maharashtra 411001', 1, NOW(), NOW());

-- 3. Create a SECOND user (ID 2) to act as a normal customer who submits ratings
INSERT IGNORE INTO users (id, name, email, password, address, role, created_at, updated_at)
VALUES (2, 'Test Customer Account Ledger', 'customer@test.com', 'HashedPassword123!', 'Kothrud, Pune, Maharashtra', 'User', NOW(), NOW());

-- 4. Insert a rating where User 2 rates Store 1 (Owned by User 1)
INSERT IGNORE INTO ratings (user_id, store_id, rating, created_at, updated_at)
VALUES (2, 1, 5, NOW(), NOW());


SELECT * FROM users;
SELECT * FROM stores;
SELECT * FROM ratings;


