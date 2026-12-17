-- Neighborhood cafe: customers, menu drinks, and orders.
DROP TABLE IF EXISTS order_items;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS drinks;
DROP TABLE IF EXISTS customers;

CREATE TABLE customers (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  city TEXT NOT NULL,
  joined_on TEXT NOT NULL
);

CREATE TABLE drinks (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  price REAL NOT NULL,
  caffeine_mg INTEGER NOT NULL
);

CREATE TABLE orders (
  id INTEGER PRIMARY KEY,
  customer_id INTEGER NOT NULL REFERENCES customers(id),
  ordered_on TEXT NOT NULL,
  channel TEXT NOT NULL
);

CREATE TABLE order_items (
  id INTEGER PRIMARY KEY,
  order_id INTEGER NOT NULL REFERENCES orders(id),
  drink_id INTEGER NOT NULL REFERENCES drinks(id),
  quantity INTEGER NOT NULL
);

INSERT INTO customers (id, name, city, joined_on) VALUES
  (1, 'Nora Kline', 'Budapest', '2023-04-12'),
  (2, 'Omar Reyes', 'Vienna', '2023-08-01'),
  (3, 'Priya Shah', 'Budapest', '2024-01-19'),
  (4, 'Leo Martens', 'Prague', '2024-02-03'),
  (5, 'Ines Duarte', 'Budapest', '2024-05-22');

INSERT INTO drinks (id, name, category, price, caffeine_mg) VALUES
  (1, 'House Espresso', 'Coffee', 2.40, 64),
  (2, 'Oat Latte', 'Coffee', 3.80, 75),
  (3, 'Cold Brew', 'Coffee', 4.20, 155),
  (4, 'Matcha Latte', 'Tea', 4.50, 35),
  (5, 'Chamomile', 'Tea', 2.90, 0),
  (6, 'Cocoa Steam', 'Other', 3.50, 10),
  (7, 'Seasonal Mocha', 'Coffee', 4.90, 90);

INSERT INTO orders (id, customer_id, ordered_on, channel) VALUES
  (1, 1, '2024-06-01', 'counter'),
  (2, 2, '2024-06-01', 'app'),
  (3, 3, '2024-06-02', 'counter'),
  (4, 1, '2024-06-03', 'app'),
  (5, 5, '2024-06-03', 'counter'),
  (6, 4, '2024-06-04', 'app'),
  (7, 3, '2024-06-05', 'counter'),
  (8, 2, '2024-06-05', 'app');

INSERT INTO order_items (id, order_id, drink_id, quantity) VALUES
  (1, 1, 1, 1),
  (2, 1, 5, 1),
  (3, 2, 3, 2),
  (4, 3, 2, 1),
  (5, 3, 4, 1),
  (6, 4, 7, 1),
  (7, 5, 2, 2),
  (8, 5, 6, 1),
  (9, 6, 3, 1),
  (10, 7, 1, 2),
  (11, 7, 4, 1),
  (12, 8, 7, 1),
  (13, 8, 5, 2);
