const path = require('path');
const Database = require('better-sqlite3');

// Create or open database file
const dbPath = path.join(__dirname, 'app.db');
const db = new Database(dbPath);

// Create a sample table if not exists
db.prepare(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT
  )
`).run();

module.exports = db;
