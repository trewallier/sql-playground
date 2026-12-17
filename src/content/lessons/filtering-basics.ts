import type { Lesson } from '../types'

export const filteringBasicsLesson: Lesson = {
  id: 'filtering-basics',
  title: 'Filtering basics',
  summary:
    'Practice WHERE, pattern matching, sorting, and LIMIT on the Cafe menu and orders.',
  datasetId: 'cafe',
  steps: [
    {
      id: 'coffee-menu',
      prompt: 'List Coffee drinks with their name and price, cheapest first.',
      starterSql:
        "SELECT name, price\nFROM drinks\nWHERE category = 'Coffee'\nORDER BY price;",
      expectedColumns: ['name', 'price'],
      minRows: 4,
      hint: "Filter with WHERE category = 'Coffee', then ORDER BY price.",
    },
    {
      id: 'like-names',
      prompt: "Find drinks whose name contains 'Latte' (any category).",
      starterSql: "SELECT name, category, price\nFROM drinks\nWHERE name LIKE '%Latte%';",
      expectedColumns: ['name', 'category', 'price'],
      minRows: 2,
      hint: "Use LIKE with wildcards: WHERE name LIKE '%Latte%'",
    },
    {
      id: 'between-caffeine',
      prompt: 'Show drinks with caffeine between 50 and 100 mg inclusive.',
      starterSql:
        'SELECT name, caffeine_mg\nFROM drinks\nWHERE caffeine_mg BETWEEN 50 AND 100\nORDER BY caffeine_mg;',
      expectedColumns: ['name', 'caffeine_mg'],
      minRows: 3,
      hint: 'BETWEEN is inclusive on both ends.',
    },
    {
      id: 'limit-recent',
      prompt: 'List the three most recent orders (id, ordered_on, channel).',
      starterSql:
        'SELECT id, ordered_on, channel\nFROM orders\nORDER BY ordered_on DESC, id DESC\nLIMIT 3;',
      expectedColumns: ['id', 'ordered_on', 'channel'],
      minRows: 3,
      hint: 'ORDER BY ordered_on DESC then LIMIT 3.',
    },
  ],
}
