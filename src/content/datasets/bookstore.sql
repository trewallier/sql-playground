-- Tiny bookstore sample for SQL basics.
DROP TABLE IF EXISTS sales;
DROP TABLE IF EXISTS books;
DROP TABLE IF EXISTS authors;

CREATE TABLE authors (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  country TEXT NOT NULL
);

CREATE TABLE books (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  author_id INTEGER NOT NULL REFERENCES authors(id),
  genre TEXT NOT NULL,
  price REAL NOT NULL,
  published_year INTEGER NOT NULL
);

CREATE TABLE sales (
  id INTEGER PRIMARY KEY,
  book_id INTEGER NOT NULL REFERENCES books(id),
  sold_on TEXT NOT NULL,
  quantity INTEGER NOT NULL
);

INSERT INTO authors (id, name, country) VALUES
  (1, 'Ada Lovelace', 'UK'),
  (2, 'Grace Hopper', 'USA'),
  (3, 'Alan Turing', 'UK'),
  (4, 'Katherine Johnson', 'USA');

INSERT INTO books (id, title, author_id, genre, price, published_year) VALUES
  (1, 'Notes on the Analytical Engine', 1, 'Math', 18.50, 1843),
  (2, 'Compiling the Future', 2, 'Computing', 22.00, 1952),
  (3, 'Machines That Think', 3, 'Computing', 19.95, 1936),
  (4, 'Orbiting Numbers', 4, 'Science', 16.75, 1962),
  (5, 'Bridge of Equations', 1, 'Math', 14.25, 1842),
  (6, 'Debugging the Navy', 2, 'Computing', 21.40, 1959);

INSERT INTO sales (id, book_id, sold_on, quantity) VALUES
  (1, 1, '2024-01-12', 3),
  (2, 2, '2024-01-15', 5),
  (3, 3, '2024-02-02', 2),
  (4, 2, '2024-02-10', 4),
  (5, 4, '2024-02-18', 6),
  (6, 5, '2024-03-01', 1),
  (7, 6, '2024-03-08', 3),
  (8, 1, '2024-03-20', 2),
  (9, 3, '2024-04-04', 7),
  (10, 4, '2024-04-11', 2);
