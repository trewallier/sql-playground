import type { Lesson } from '../types'

export const joinsPracticeLesson: Lesson = {
  id: 'joins-practice',
  title: 'Joins practice',
  summary:
    'Connect teams, players, and matches in the sports league — aliases, multi-table joins, and self-style team pairing.',
  datasetId: 'sports',
  steps: [
    {
      id: 'player-teams',
      prompt: 'List each player name with their team name.',
      starterSql:
        'SELECT players.name AS player, teams.name AS team\nFROM players\nJOIN teams ON players.team_id = teams.id\nORDER BY team, player;',
      expectedColumns: ['player', 'team'],
      minRows: 10,
      hint: 'JOIN teams ON players.team_id = teams.id',
    },
    {
      id: 'forwards-only',
      prompt: 'Show Forward players with team city and goals, highest goals first.',
      starterSql:
        "SELECT players.name, teams.city, players.goals\nFROM players\nJOIN teams ON players.team_id = teams.id\nWHERE players.position = 'Forward'\nORDER BY players.goals DESC;",
      expectedColumns: ['name', 'city', 'goals'],
      minRows: 4,
      hint: "Filter position = 'Forward' after joining teams.",
    },
    {
      id: 'match-scorelines',
      prompt:
        'For each match, show home team name, away team name, and both scores.',
      starterSql:
        `SELECT home.name AS home_team,
       away.name AS away_team,
       matches.home_score,
       matches.away_score
FROM matches
JOIN teams AS home ON matches.home_team_id = home.id
JOIN teams AS away ON matches.away_team_id = away.id
ORDER BY matches.played_on, matches.id;`,
      expectedColumns: ['home_team', 'away_team', 'home_score', 'away_score'],
      minRows: 6,
      hint: 'Join teams twice with different aliases: home and away.',
    },
    {
      id: 'home-wins',
      prompt: 'List matches where the home team scored more than the away team.',
      starterSql:
        `SELECT home.name AS home_team,
       away.name AS away_team,
       matches.home_score,
       matches.away_score
FROM matches
JOIN teams AS home ON matches.home_team_id = home.id
JOIN teams AS away ON matches.away_team_id = away.id
WHERE matches.home_score > matches.away_score;`,
      expectedColumns: ['home_team', 'away_team', 'home_score', 'away_score'],
      minRows: 3,
      hint: 'WHERE matches.home_score > matches.away_score',
    },
  ],
}
