import type { Lesson } from '../types'

export const gettingStartedLesson: Lesson = {
  id: 'getting-started',
  title: 'Getting started',
  summary:
    'Four short steps on the Bookstore dataset: list rows, filter them, join tables, then aggregate sales.',
  datasetId: 'bookstore',
  steps: [
    {
      id: 'select-all',
      prompt: 'List every book title and price from the books table.',
      starterSql: 'SELECT title, price\nFROM books;',
      expectedColumns: ['title', 'price'],
      minRows: 6,
      hint: 'Start with SELECT column_list FROM table_name;',
    },
    {
      id: 'where-filter',
      prompt: 'Show Computing books that cost more than 20.',
      starterSql: "SELECT title, price\nFROM books\nWHERE genre = 'Computing';",
      expectedColumns: ['title', 'price'],
      minRows: 2,
      hint: "Combine filters with AND, for example: WHERE genre = 'Computing' AND price > 20",
    },
    {
      id: 'join-authors',
      prompt: 'Join books to authors and return each book title with its author name.',
      starterSql:
        'SELECT books.title, authors.name\nFROM books\nJOIN authors ON books.author_id = authors.id;',
      expectedColumns: ['title', 'name'],
      minRows: 6,
      hint: 'Use JOIN ... ON books.author_id = authors.id',
    },
    {
      id: 'group-by',
      prompt: 'For each genre, count how many books were sold (sum of sales.quantity).',
      starterSql:
        'SELECT books.genre, SUM(sales.quantity) AS copies_sold\nFROM sales\nJOIN books ON sales.book_id = books.id\nGROUP BY books.genre;',
      expectedColumns: ['genre', 'copies_sold'],
      minRows: 3,
      hint: 'Aggregate with SUM(...) and group with GROUP BY books.genre',
    },
  ],
}
