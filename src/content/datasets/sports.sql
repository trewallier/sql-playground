-- Amateur sports league: teams, players, and matches.
DROP TABLE IF EXISTS matches;
DROP TABLE IF EXISTS players;
DROP TABLE IF EXISTS teams;

CREATE TABLE teams (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  city TEXT NOT NULL,
  founded_year INTEGER NOT NULL
);

CREATE TABLE players (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  team_id INTEGER NOT NULL REFERENCES teams(id),
  position TEXT NOT NULL,
  jersey INTEGER NOT NULL,
  goals INTEGER NOT NULL
);

CREATE TABLE matches (
  id INTEGER PRIMARY KEY,
  home_team_id INTEGER NOT NULL REFERENCES teams(id),
  away_team_id INTEGER NOT NULL REFERENCES teams(id),
  played_on TEXT NOT NULL,
  home_score INTEGER NOT NULL,
  away_score INTEGER NOT NULL,
  venue TEXT NOT NULL
);

INSERT INTO teams (id, name, city, founded_year) VALUES
  (1, 'Danube Foxes', 'Budapest', 1998),
  (2, 'Alpine Owls', 'Innsbruck', 2004),
  (3, 'River Otters', 'Belgrade', 1991),
  (4, 'Harbor Gulls', 'Gdansk', 2009);

INSERT INTO players (id, name, team_id, position, jersey, goals) VALUES
  (1, 'Mila Kovacs', 1, 'Forward', 9, 12),
  (2, 'Jonas Weber', 1, 'Midfield', 8, 5),
  (3, 'Sara Novak', 1, 'Defense', 4, 1),
  (4, 'Erik Holm', 2, 'Forward', 11, 9),
  (5, 'Lina Berger', 2, 'Goalkeeper', 1, 0),
  (6, 'Tomas Ilic', 3, 'Forward', 10, 14),
  (7, 'Ana Petrovic', 3, 'Midfield', 6, 7),
  (8, 'Piotr Nowak', 4, 'Forward', 7, 8),
  (9, 'Helena Kruk', 4, 'Defense', 3, 2),
  (10, 'Mateo Ruiz', 2, 'Midfield', 14, 4);

INSERT INTO matches (id, home_team_id, away_team_id, played_on, home_score, away_score, venue) VALUES
  (1, 1, 2, '2024-03-10', 2, 1, 'Island Pitch'),
  (2, 3, 4, '2024-03-10', 0, 0, 'River Arena'),
  (3, 2, 3, '2024-03-17', 1, 3, 'Alpine Field'),
  (4, 4, 1, '2024-03-17', 2, 2, 'Harbor Ground'),
  (5, 1, 3, '2024-03-24', 1, 0, 'Island Pitch'),
  (6, 2, 4, '2024-03-24', 3, 1, 'Alpine Field');
