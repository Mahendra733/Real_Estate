const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'amaravati-real-estate-super-secret-key';

// Middleware
app.use(cors());
app.use(express.json());

// API Routes

// 1. Submit a consultation form
app.post('/api/consultations', (req, res) => {
    const { name, phone, purpose } = req.body;
    
    if (!name || !phone || !purpose) {
        return res.status(400).json({ error: 'Name, phone, and purpose are required.' });
    }

    const query = `INSERT INTO consultations (name, phone, purpose) VALUES (?, ?, ?)`;
    db.run(query, [name, phone, purpose], function(err) {
        if (err) {
            console.error('Error inserting consultation:', err);
            return res.status(500).json({ error: 'Failed to submit consultation.' });
        }
        res.status(201).json({ message: 'Consultation submitted successfully!', id: this.lastID });
    });
});

// 2. Admin Login
app.post('/api/admin/login', (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ error: 'Username and password are required.' });
    }

    db.get(`SELECT * FROM admins WHERE username = ?`, [username], async (err, admin) => {
        if (err) {
            return res.status(500).json({ error: 'Database error.' });
        }
        if (!admin) {
            return res.status(401).json({ error: 'Invalid credentials.' });
        }

        const match = await bcrypt.compare(password, admin.password);
        if (match) {
            const token = jwt.sign({ id: admin.id, username: admin.username }, JWT_SECRET, { expiresIn: '1d' });
            res.json({ message: 'Login successful', token });
        } else {
            res.status(401).json({ error: 'Invalid credentials.' });
        }
    });
});

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (token == null) return res.sendStatus(401);

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) return res.sendStatus(403);
        req.user = user;
        next();
    });
};

// 3. Get all consultations (Protected Route)
app.get('/api/admin/consultations', authenticateToken, (req, res) => {
    db.all(`SELECT * FROM consultations ORDER BY created_at DESC`, [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: 'Failed to fetch consultations.' });
        }
        res.json(rows);
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
