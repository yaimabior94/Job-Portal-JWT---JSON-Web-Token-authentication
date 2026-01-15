import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import db from '../db.js';

const router = express.Router();
const SECRET_KEY = process.env.SECRET_KEY || 'your_secret_key';

// Register
router.post('/register', async (req, res) => {
    const { username, password, role } = req.body; // role: 'admin' or 'member'

    if (!username || !password || !role) {
        return res.status(400).json({ message: 'Missing fields' });
    }

    // Check if user exists (using lowdb)
    // LowDB v7+ is async and data is in db.data
    await db.read();
    const userExists = db.data.users.find(u => u.username === username);

    if (userExists) {
        return res.status(400).json({ message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = { id: uuidv4(), username, password: hashedPassword, role };

    db.data.users.push(newUser);
    await db.write();

    res.status(201).json({ message: 'User registered successfully' });
});

// Login
router.post('/login', async (req, res) => {
    const { username, password } = req.body;

    await db.read();
    const user = db.data.users.find(u => u.username === username);

    if (!user) {
        return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user.id, role: user.role }, SECRET_KEY, { expiresIn: '1h' });
    res.json({ token, role: user.role });
});

export default router;
