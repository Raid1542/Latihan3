const express = require('express');
const app = express();
const PORT = 8001;

// Token rahasia
const TOKEN = "mysecrettoken";

// Middleware Bearer Token
function authBearer(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Token tidak ditemukan' });
    }

    if (token !== TOKEN) {
        return res.status(403).json({ error: 'Token salah atau tidak valid' });
    }

    next();
}

// Endpoint utama (Bagian B)
app.get('/', (req, res) => {
    res.send('Hello from Express API!');
});

// Endpoint /api/about (Bagian C)
app.get('/api/about', (req, res) => {
    res.json([
        { id: 1, name: 'Andi', job: 'Senior Programmer' },
        { id: 2, name: 'Budi', job: 'Technical Report' },
        { id: 3, name: 'Cindy', job: 'Front-end Programmer' },
        { id: 4, name: 'Deli', job: 'UI/UX Designer' },
        { id: 5, name: 'Erlang', job: 'Marketing' }
    ]);
});

// Endpoint terlindungi (Bagian D)
app.get('/api/payments', authBearer, (req, res) => {
    res.json([
        { id: 1, user: 'Andi', amount: 150000, status: 'Success', method: 'Bank Transfer' },
        { id: 2, user: 'Budi', amount: 250000, status: 'pending', method: 'Credit Card' },
        { id: 3, user: 'Cici', amount: 50000, status: 'Failed', method: 'E-Wallet' }
    ]);
});

// Jalankan server
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});