const SCHEMA = `
CREATE TABLE IF NOT EXISTS categories (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK(type IN ('income', 'expense'))
);
CREATE TABLE IF NOT EXISTS transactions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  amount REAL NOT NULL,
  category_id INTEGER NOT NULL,
  date TEXT NOT NULL,
  comment TEXT,
  FOREIGN KEY (category_id) REFERENCES categories(id)
);
`;

const DEFAULT_CATEGORIES = [
    { name: 'Еда', type: 'expense' },
    { name: 'Транспорт', type: 'expense' },
    { name: 'Зарплата', type: 'income' }
];

const INSERT_CATEGORY = 'INSERT INTO categories (name, type) VALUES (?, ?)';

export async function initSchema(db) {
    await db.exec(SCHEMA);

    const { count } = await db.get('SELECT COUNT(*) AS count FROM categories');
    if (count > 0) return;

    await db.batch(
        DEFAULT_CATEGORIES.map(({ name, type }) => ({
            sql: INSERT_CATEGORY,
            params: [name, type],
        }))
    );
}