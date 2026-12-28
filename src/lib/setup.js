import db from './db.js';

db.exec(`
  CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    prod_title TEXT NOT NULL,
    content TEXT,
    price REAL NOT NULL,
    img TEXT, 
    category TEXT NOT NULL
  )
`);