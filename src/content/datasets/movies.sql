-- Indie film club: movies, members, and ratings.
DROP TABLE IF EXISTS ratings;
DROP TABLE IF EXISTS members;
DROP TABLE IF EXISTS movies;

CREATE TABLE movies (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  director TEXT NOT NULL,
  genre TEXT NOT NULL,
  year INTEGER NOT NULL,
  runtime_min INTEGER NOT NULL
);

CREATE TABLE members (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  favorite_genre TEXT NOT NULL,
  joined_year INTEGER NOT NULL
);

CREATE TABLE ratings (
  id INTEGER PRIMARY KEY,
  movie_id INTEGER NOT NULL REFERENCES movies(id),
  member_id INTEGER NOT NULL REFERENCES members(id),
  score INTEGER NOT NULL,
  rated_on TEXT NOT NULL
);

INSERT INTO movies (id, title, director, genre, year, runtime_min) VALUES
  (1, 'Night Tram', 'Eszter Varga', 'Drama', 2019, 98),
  (2, 'Circuit Breaker', 'Noah Blake', 'Sci-Fi', 2021, 112),
  (3, 'Harbor Lights', 'Marta Costa', 'Romance', 2018, 105),
  (4, 'Quiet Orbit', 'Kenji Aoki', 'Sci-Fi', 2022, 121),
  (5, 'Bread & Salt', 'Ivana Horvat', 'Comedy', 2020, 89),
  (6, 'Last Ferry', 'Eszter Varga', 'Drama', 2023, 101),
  (7, 'Pixel Garden', 'Noah Blake', 'Animation', 2017, 84),
  (8, 'Blue Ticket', 'Marta Costa', 'Comedy', 2024, 93);

INSERT INTO members (id, name, favorite_genre, joined_year) VALUES
  (1, 'Alex Chen', 'Sci-Fi', 2020),
  (2, 'Bella Novak', 'Drama', 2019),
  (3, 'Chris Adeyemi', 'Comedy', 2021),
  (4, 'Dana Weiss', 'Romance', 2022),
  (5, 'Eli Park', 'Sci-Fi', 2023),
  (6, 'Farah Haddad', 'Animation', 2021);

INSERT INTO ratings (id, movie_id, member_id, score, rated_on) VALUES
  (1, 1, 2, 5, '2024-01-05'),
  (2, 1, 3, 4, '2024-01-08'),
  (3, 2, 1, 5, '2024-01-12'),
  (4, 2, 5, 4, '2024-01-14'),
  (5, 3, 4, 5, '2024-01-20'),
  (6, 3, 2, 3, '2024-01-22'),
  (7, 4, 1, 5, '2024-02-01'),
  (8, 4, 5, 5, '2024-02-03'),
  (9, 5, 3, 4, '2024-02-10'),
  (10, 5, 6, 3, '2024-02-11'),
  (11, 6, 2, 5, '2024-02-18'),
  (12, 6, 4, 4, '2024-02-19'),
  (13, 7, 6, 5, '2024-03-01'),
  (14, 7, 3, 4, '2024-03-02'),
  (15, 8, 3, 5, '2024-03-10'),
  (16, 8, 1, 3, '2024-03-12'),
  (17, 2, 3, 4, '2024-03-15'),
  (18, 4, 2, 4, '2024-03-18');
