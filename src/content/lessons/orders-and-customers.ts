import type { Lesson } from '../types'

export const ordersAndCustomersLesson: Lesson = {
  id: 'orders-and-customers',
  title: 'Orders & customers',
  summary:
    'Combine cafe tables for multi-join reports: who ordered what, channel mix, and top spenders.',
  datasetId: 'cafe',
  steps: [
    {
      id: 'distinct-cities',
      prompt: 'List the distinct customer cities, sorted alphabetically.',
      starterSql: 'SELECT DISTINCT city\nFROM customers\nORDER BY city;',
      expectedColumns: ['city'],
      minRows: 3,
      hint: 'SELECT DISTINCT city FROM customers',
    },
    {
      id: 'order-lines',
      prompt:
        'Show each order line as customer name, drink name, and quantity.',
      starterSql:
        `SELECT customers.name AS customer,
       drinks.name AS drink,
       order_items.quantity
FROM order_items
JOIN orders ON order_items.order_id = orders.id
JOIN customers ON orders.customer_id = customers.id
JOIN drinks ON order_items.drink_id = drinks.id
ORDER BY customers.name, drinks.name;`,
      expectedColumns: ['customer', 'drink', 'quantity'],
      minRows: 10,
      hint: 'Join order_items → orders → customers and drinks.',
    },
    {
      id: 'channel-counts',
      prompt: 'Count orders per channel (app vs counter).',
      starterSql:
        'SELECT channel, COUNT(*) AS order_count\nFROM orders\nGROUP BY channel\nORDER BY channel;',
      expectedColumns: ['channel', 'order_count'],
      minRows: 2,
      hint: 'GROUP BY channel.',
    },
    {
      id: 'top-spenders',
      prompt:
        'For each customer, sum drink price × quantity as total_spent; show the top spenders first.',
      starterSql:
        `SELECT customers.name,
       ROUND(SUM(drinks.price * order_items.quantity), 2) AS total_spent
FROM order_items
JOIN orders ON order_items.order_id = orders.id
JOIN customers ON orders.customer_id = customers.id
JOIN drinks ON order_items.drink_id = drinks.id
GROUP BY customers.id, customers.name
ORDER BY total_spent DESC;`,
      expectedColumns: ['name', 'total_spent'],
      minRows: 5,
      hint: 'SUM(drinks.price * order_items.quantity) grouped by customer.',
    },
  ],
}
