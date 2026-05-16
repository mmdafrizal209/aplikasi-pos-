import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(process.cwd(), 'pos.db');

declare global {
  var db: Database.Database | undefined;
}

const db = global.db || new Database(dbPath);

if (process.env.NODE_ENV !== 'production') {
  global.db = db;
}

// Initialize database schema
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price REAL NOT NULL,
    stock INTEGER NOT NULL DEFAULT 0,
    category TEXT,
    image_url TEXT
  );

  CREATE TABLE IF NOT EXISTS transactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT CHECK(type IN ('sale', 'purchase')) NOT NULL,
    total_amount REAL NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS transaction_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    transaction_id INTEGER NOT NULL,
    product_id INTEGER NOT NULL,
    quantity INTEGER NOT NULL,
    price REAL NOT NULL,
    FOREIGN KEY (transaction_id) REFERENCES transactions(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
  );
`);

// Seed initial data if empty
const productsCount = db.prepare('SELECT COUNT(*) as count FROM products').get() as { count: number };
if (productsCount.count === 0 || productsCount.count < 10) {
  // Clear existing to re-seed with better images
  db.exec('PRAGMA foreign_keys = OFF');
  db.exec('DELETE FROM products');
  db.exec('DELETE FROM transaction_items');
  db.exec('DELETE FROM transactions');
  db.exec("DELETE FROM sqlite_sequence WHERE name='products'");
  db.exec("DELETE FROM sqlite_sequence WHERE name='transactions'");
  db.exec("DELETE FROM sqlite_sequence WHERE name='transaction_items'");
  db.exec('PRAGMA foreign_keys = ON');

  const insertProduct = db.prepare('INSERT INTO products (name, price, stock, category, image_url) VALUES (?, ?, ?, ?, ?)');
  
  // Coffee
  insertProduct.run('Espresso Single', 25000, 50, 'Coffee', 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&q=80&w=400');
  insertProduct.run('Cafe Latte', 35000, 30, 'Coffee', 'https://images.unsplash.com/photo-1541167760496-162955ed8a9f?auto=format&fit=crop&q=80&w=400');
  insertProduct.run('Cappuccino', 32000, 40, 'Coffee', 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&q=80&w=400');
  insertProduct.run('Iced Americano', 28000, 45, 'Coffee', 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=400');
  
  // Non-Coffee
  insertProduct.run('Matcha Latte', 38000, 25, 'Non-Coffee', 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&q=80&w=400');
  insertProduct.run('Fresh Orange Juice', 22000, 20, 'Non-Coffee', 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&q=80&w=400');
  
  // Food
  insertProduct.run('Classic Croissant', 18000, 20, 'Food', 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=400');
  insertProduct.run('New York Cheesecake', 42000, 15, 'Food', 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&q=80&w=400');
  insertProduct.run('Chocolate Brownie', 25000, 30, 'Food', 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&q=80&w=400');
  insertProduct.run('Avocado Toast', 45000, 10, 'Food', 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=400');
  insertProduct.run('Blueberry Muffin', 20000, 25, 'Food', 'https://images.unsplash.com/photo-1558401391-7899b4bd5bbf?auto=format&fit=crop&q=80&w=400');
  insertProduct.run('Shoyu Ramen', 55000, 15, 'Food', 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&q=80&w=400');
  insertProduct.run('Beef Burger', 48000, 12, 'Food', 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=400');
  insertProduct.run('Margherita Pizza', 65000, 8, 'Food', 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=400');
  insertProduct.run('Club Sandwich', 35000, 18, 'Food', 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=400');
}

export default db;
