-- =====================================================
-- 1. QUẢN LÝ DATABASE
-- =====================================================
CREATE DATABASE IF NOT EXISTS mydb;

-- Thử nghiệm bật/tắt chế độ Read-Only cho Database
ALTER DATABASE mydb READ ONLY = 1;
-- DROP DATABASE mydb; -- Sẽ lỗi vì đang ở chế độ Read-Only
ALTER DATABASE mydb READ ONLY = 0;


-- =====================================================
-- 2. TẠO VÀ CHỈNH SỬA BẢNG EMPLOYEE
-- =====================================================
USE mydb;

CREATE TABLE employee ( 
    employee_id INT PRIMARY KEY, 
    first_name VARCHAR(50), 
    last_name VARCHAR(50), 
    hourly_pay DECIMAL(5, 2), -- (Tổng số chữ số, số chữ số sau dấu phẩy)
    hire_date DATE 
);

-- Thêm cột phone_number rồi đổi tên thành email, sau đó sửa kiểu dữ liệu và vị trí
ALTER TABLE employee ADD phone_number VARCHAR(10);
ALTER TABLE employee RENAME COLUMN phone_number TO email; -- Thay doi ten truong
ALTER TABLE employee MODIFY COLUMN email VARCHAR(100); -- Thay doi kieu du lieu
ALTER TABLE employee MODIFY email VARCHAR(100) AFTER last_name;


-- =====================================================
-- 3. THAO TÁC DỮ LIỆU (DML) & XỬ LÝ LỖI
-- =====================================================
-- Chèn dữ liệu hợp lệ đầu tiên (chú ý kiểu dữ liệu của các cột)
INSERT INTO employee VALUES (1, "Nguyen", "The", 92.22, "2023-03-03");

-- Chèn nhiều dòng cùng lúc (dòng có ID = 1 bị trùng khóa chính nên sẽ lỗi nếu chạy cả cụm, đây là các dòng thành công)
INSERT INTO employee VALUES  
    (2, "Nguyen", "The","e@gmail.com", 92.22, "2023-03-03"), 
    (3, "Nguyen", "The", "e@gmail.com", 92.22, "2023-03-03");

-- Chèn có chỉ định rõ tên cột
INSERT INTO employee (employee_id, first_name, last_name) 
VALUES (9, "Nguyen", "The");

-- Truy vấn dữ liệu
SELECT * FROM employee;
SELECT employee_id, first_name FROM employee;
SELECT * FROM employee WHERE employee_id = 1;
SELECT * FROM employee WHERE hourly_pay IS NULL;

-- Cập nhật dữ liệu (UPDATE)
UPDATE employee SET hourly_pay = 22.33 WHERE employee_id = 1;
UPDATE employee SET hourly_pay = 22.33, first_name = "hung" WHERE employee_id = 1;

-- Xóa dữ liệu (DELETE)
DELETE FROM employee WHERE employee_id = 1;


-- =====================================================
-- 4. TRANSACTION (COMMIT & ROLLBACK)
-- =====================================================
COMMIT;

SET AUTOCOMMIT = OFF;

-- Thử nghiệm xóa và rollback
DELETE FROM employee WHERE employee_id = 2;
SELECT * FROM employee; -- Lúc này ID = 2 đã biến mất

ROLLBACK; -- Hoàn tác lại thao tác xóa vừa rồi
SELECT * FROM employee; -- ID = 2 đã xuất hiện trở lại


-- =====================================================
-- 5. KIỂU DỮ LIỆU NGÀY THỜI GIAN (DATETIME)
-- =====================================================
CREATE TABLE TypeOfDateTime ( 
    d DATE, 
    t TIME, 
    dt DATETIME 
);

SELECT * FROM TypeOfDateTime;

INSERT INTO TypeOfDateTime
VALUE(current_date(), current_time(), now());
-- current_date() will take the current date
-- current_time() will take the current time
-- now() will take the current date and time

-- UNIQUE is used to make the field unique (just add it after the field in the database)

-- WANT TO CHANGE THE FIELD IN THE EXISTING TABLE INTO UNIQUE
ALTER TABLE employee
ADD CONSTRAINT UNIQUE (last_name);

-- NOT NULL




-- CHECK: LIMIT WHAT VALUES CAN BE PLACED IN A COLUMN
DROP TABLE employee;

CREATE TABLE employee ( 
    employee_id INT PRIMARY KEY, 
    first_name VARCHAR(50), 
    last_name VARCHAR(50), 
    hourly_pay DECIMAL(5, 2),
    hire_date DATE
    CONSTRAINT chk_hourly_pay CHECK (hourly_pay >= 100)
    );
-- CONSTRAINT chk_hourly_pay CHECK (hourly_pay >= 100) -- help to make sure that the minimum value which can be inserted into hourly_pay
DROP TABLE employee;

-- If you want to add CHECK into an existing table
ALTER TABLE employee
ADD CONSTRAINT check_hourly_pay CHECK(hourly_pay >= 80);

INSERT INTO employee VALUES  
    (2, "Nguyen", "The", 92.22, "2023-03-03"), 
    (3, "Nguyen", "The", 100, "2023-03-03"),
    (4, "Trung", "Thanh", 111, "2022-09-18");
    -- this row is violating the CHECK constraint
    
-- If you want to remove CHECK constraint
ALTER TABLE employee
DROP CHECK check_hourly_pay;

-- DEFAULT: just add into to the field that you want to set a DEFAULT value
CREATE TABLE products (
	product_id INT,
    product_name VARCHAR(50),
    price DECIMAL(5, 2)
);

INSERT INTO products
VALUES (1, "Shoes", 22.33),
		(2, "TV", 33),
		(3, "Air conditioner", 44);
        
INSERT INTO products
VALUES (4, "Straw", 0),
		(5, "napkin", 0),
		(6, "spoon", 0);
        
SET SQL_SAFE_UPDATES = 0; -- Turn off the safe mode

DELETE FROM products
WHERE product_id >= 4;

-- Add DEFAULT when we create a new table
CREATE TABLE products (
	product_id INT,
    product_name VARCHAR(50),
    price DECIMAL(5, 2) DEFAULT 0.00
);

-- Add DEFAULT when we have an existing table
ALTER TABLE products
ALTER price SET DEFAULT 0;

INSERT INTO products(product_id, product_name)
VALUES (4, "Straw"),
		(5, "napkin"),
		(6, "spoon");
        
        

-- PRIMARY KEY
CREATE TABLE trasactions (
	transaction_id INT PRIMARY KEY,
    amount DECIMAL(5,2)
);

-- Change for an existing table
ALTER TABLE transactions
ADD CONSTRAINT PRIMARY KEY(transaction_id);


-- AUTO_INCREMENT
DROP TABLE transactions;

RENAME TABLE trasactions TO transactions;

CREATE TABLE transactions (
	transaction_id INT PRIMARY KEY AUTO_INCREMENT,
    amount DECIMAL(5,2)
);

-- Change the start value of AUTO_INCREMENT
ALTER TABLE transactions
AUTO_INCREMENT = 1000;

INSERT INTO transactions(amount)
VALUES (400), 
(45.55), 
(22.55);



-- FOREIGN KEY
CREATE TABLE customers (
	customer_id INT PRIMARY KEY AUTO_INCREMENT,
    first_name VARCHAR(50),
    last_name VARCHAR(50)
);

INSERT INTO customers (first_name, last_name) 
VALUES ("Harry", "Kane"),
("Jelly", "Fish"),
("Cockney", "Fiell");

SELECT * FROM customers;

DROP TABLE transactions;

CREATE TABLE transactions (
	transaction_id INT PRIMARY KEY AUTO_INCREMENT,
    amount DECIMAL (5, 2),
    customer_id INT,
    FOREIGN KEY (customer_id) REFERENCES customers(customer_id) -- Add FOREIGN KEY
);

-- Drop a FOREIGN KEY
ALTER TABLE transactions
DROP FOREIGN KEY transactions_ibfk_1;

-- Add a FOREIGN KEY if there's a table existing
ALTER TABLE transactions
ADD CONSTRAINT ibfk_customer_id
FOREIGN KEY (customer_id) REFERENCES customers(customer_id);

SELECT * FROM transactions;


INSERT INTO customers (first_name, last_name) 
VALUES ("Harry", "Kane"),
("Jelly", "Fish"),
("Cockney", "Fiell"),
("Cockney", "Fiell");


INSERT INTO transactions(amount, customer_id)
VALUES 
(22.55, NULL);



-- JOIN (Important)


-- INNER JOIN
SELECT *
FROM transactions INNER JOIN customers
ON transactions.customer_id = customers.customer_id;
-- This line tells SQL that get the lines of data from both parties that have the same customer_id

-- LEFT JOIN
SELECT *
FROM transactions LEFT JOIN customers
ON transactions.customer_id = customers.customer_id;
-- This line tells SQL that get all the lines of data from the left party (Transaction) and take the data from the right if possible that has the same customer_id with the left party


-- RIGHT JOIN
SELECT *
FROM transactions RIGHT JOIN customers
ON transactions.customer_id = customers.customer_id;
-- This line tells SQL that get all the lines of data from the right party (Customers) and take the data from the left if possible that has the same customer_id with the right party


-- FUNCTION
-- Count the number of rows in a column
SELECT COUNT(first_name) AS count
FROM employee;

-- Find the max/min value in a column
SELECT MAX(price) AS max_price
FROM products;

-- Calculate the average total in a column
SELECT AVG(price) AS average_price
FROM products;

-- Calculate the sum in a column
SELECT SUM(price) AS sum
FROM products;

-- Combine two columns into a new column
SELECT CONCAT(product_id," ", product_name) AS full_name
FROM products;

-- Logical operator (AND, OR, NOT, BETWEEN...AND/ IN ...)
SELECT *
FROM products
WHERE product_name='Shoes' AND price > 10;

SELECT * 
FROM products 
WHERE NOT product_name='Shoes';

SELECT *
FROM products
WHERE product_name IN ("Shoes", "TV", "Straw");


-- Wild card characters: % and _ --> start or end with
SELECT * FROM products
WHERE product_name LIKE "s%"; -- Start with s

SELECT * FROM products
WHERE product_name LIKE "%p"; -- End with s

SELECT * FROM products
WHERE product_name LIKE "_hoes";-- _ represents a random value followed by es


-- ORDER BY
SELECT * FROM products
ORDER BY price DESC;

-- LIMIT - limit the number of records
SELECT * FROM products
LIMIT 1;

SELECT * FROM products
LIMIT 1, 1; -- LIMIT the number of rows eliminated(offset), the number of rows taken after offset
  
  
-- UNION: combines the results of two or more select statements
SELECT * FROM customers
UNION
SELECT * FROM products;
-- you have to make sure that the number of columns is the same for both

-- In the situation when there are differences in the number of columns

SELECT first_name, last_name FROM employee
UNION
SELECT first_name, last_name FROM customers;

-- UNION ALL: it will include any duplicates

-- SELF-JOIN: 
-- join another copy of a table to itself
-- used to compare rows of the same table
-- helps to display a hirerachy of data


UPDATE customers
SET referal_id = NULL
WHERE customer_id = 1;

ALTER TABLE customers
ADD COLUMN referal_id INT;


-- VIEWS: is a virtual table defined based on the results of a SQL query
-- Syntax: CREATE VIEW (expected_table) AS + wanted SQL query
CREATE VIEW customer_view AS
SELECT *  FROM customers;

-- Drop view
DROP VIEW customer_view;

-- Another example
CREATE VIEW customer_emails AS
SELECT customer_email FROM customers;

-- when there are any changes in the database, all the things in views also change 



-- INDEX
-- Index (BTree Data Structure)
-- Index are used to find values within a specific column more quickly
-- MySQL normally searches sequentially through a column
-- The longer the column, the more expensive the operation is
-- UPDATE takes more time, SELECT takes less time

-- Show INDEX from a table
SHOW INDEXES FROM customers;

-- To create index for a column in the customers table
CREATE INDEX last_name_idx
ON customers(last_name);

-- To create multi-index
CREATE INDEX last_name_first_name_idx
ON customers(last_name, first_name);

SHOW INDEXES FROM customers;

-- DROP INDEX
ALTER TABLE customers
DROP INDEX last_name_idx;



-- when using multi-index, you have to be careful with some parts
-- it will find the values based on
-- col 1
-- col 1 and col 2
-- col 1, col 2 and col 3
-- => It means that it will attach with col 1
-- => The column order when creating index is very important
-- If you search only col 2 and col 3, the INDEX function doesn't work
-- Instead, it will scan all tables




-- SUBQUERY
-- A query within another query
-- Query(subquery)

SELECT *
FROM products
WHERE price > (SELECT AVG(price) FROM products);

-- DISTINCT helps to remove any duplicate values
 
-- IN/NOT IN (.....): contains or not countain something

-- GROUP BY = aggregate all rows by a specific column
-- pften used with aggregate functions
-- ex: SUM(), MAX(), MIN(), AVG(), COUNT()

-- to show how much money he made according to order_date
SELECT SUM(amount) AS total_amount, order_date
FROM transactions
GROUP BY order_date


-- The difference between WHERE and HAVING
-- WHERE: Use before GROUP BY
-- WHERE can't be used with calculated function: SUM, COUNT, ABG,...
-- WHERE will be applied to original data in table
-- HAVING: Use after GROUP BY
-- HAVING can be used with calculated function
-- HAVING will be applied to results that are aggregated or grouped










 

        








