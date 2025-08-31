const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

// Initialize SQLite database
const db = new sqlite3.Database('hotel_bookings.db', (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
    } else {
        console.log('Connected to SQLite database.');
        db.run(`CREATE TABLE IF NOT EXISTS bookings (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            guest_name TEXT NOT NULL,
            room_type TEXT NOT NULL,
            check_in TEXT NOT NULL,
            check_out TEXT NOT NULL
        )`);
    }
});

// Get all bookings
app.get('/bookings', (req, res) => {
    db.all('SELECT * FROM bookings', [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

// Create a new booking
app.post('/bookings', (req, res) => {
    const { guestName, roomType, checkIn, checkOut } = req.body;
    if (!guestName || !roomType || !checkIn || !checkOut) {
        res.status(400).json({ error: 'All fields are required' });
        return;
    }
    db.run(
        'INSERT INTO bookings (guest_name, room_type, check_in, check_out) VALUES (?, ?, ?, ?)',
        [guestName, roomType, checkIn, checkOut],
        function (err) {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            res.status(201).json({ id: this.lastID });
        }
    );
});

// Delete a booking
app.delete('/bookings/:id', (req, res) => {
    const id = req.params.id;
    db.run('DELETE FROM bookings WHERE id = ?', id, function (err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.status(200).json({ message: 'Booking deleted' });
    });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});