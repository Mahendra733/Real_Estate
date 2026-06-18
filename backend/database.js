const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const bcrypt = require('bcryptjs');

const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database', err.message);
    } else {
        console.log('Connected to the SQLite database.');
        
        // Create consultations table
        db.run(`
            CREATE TABLE IF NOT EXISTS consultations (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                phone TEXT NOT NULL,
                purpose TEXT NOT NULL,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `);

        // Create admins table
        db.run(`
            CREATE TABLE IF NOT EXISTS admins (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                username TEXT UNIQUE NOT NULL,
                password TEXT NOT NULL
            )
        `, async (err) => {
            if (!err) {
                // Check if admin exists, if not create default
                db.get("SELECT * FROM admins WHERE username = 'admin'", async (err, row) => {
                    if (!row) {
                        const hashedPassword = await bcrypt.hash('admin123', 10);
                        db.run("INSERT INTO admins (username, password) VALUES (?, ?)", ['admin', hashedPassword]);
                        console.log('Default admin created (username: admin, password: admin123). Please change later.');
                    }
                });
            }
        });
    }
});

module.exports = db;
