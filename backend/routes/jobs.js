import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import db from '../db.js';
import { verifyToken, verifyAdmin } from '../middleware/auth.js';

const router = express.Router();

// Get all vacancies (Public)
router.get('/', async (req, res) => {
    await db.read();
    // Return only summary info for public list
    const summaries = db.data.vacancies.map(({ id, title, company, location, type }) => ({
        id, title, company, location, type
    }));
    res.json(summaries);
});

// Get vacancies detail (Authenticated)
// Requirement: "List Vacancies should available by REST API, but need Auth to access."
// Wait, prompt said: "Job vacancies list is available for the public but to read more detail and apply the jobs, member should register and login."
// So List is public (already done above). Detail is protected.
router.get('/:id', verifyToken, async (req, res) => {
    await db.read();
    const job = db.data.vacancies.find(j => j.id === req.params.id);
    if (!job) {
        return res.status(404).json({ message: 'Job not found' });
    }
    res.json(job);
});

// Create Vacancy (Admin only)
router.post('/', [verifyToken, verifyAdmin], async (req, res) => {
    const { title, company, description, location, type, salary } = req.body;
    if (!title || !company) {
        return res.status(400).json({ message: 'Title and Company are required' });
    }

    const newJob = {
        id: uuidv4(),
        title,
        company,
        description,
        location,
        type,
        salary,
        postedAt: new Date().toISOString()
    };

    await db.read();
    db.data.vacancies.push(newJob);
    await db.write();

    res.status(201).json(newJob);
});

// Update Vacancy (Admin only)
router.put('/:id', [verifyToken, verifyAdmin], async (req, res) => {
    const { id } = req.params;
    await db.read();
    const index = db.data.vacancies.findIndex(j => j.id === id);

    if (index === -1) {
        return res.status(404).json({ message: 'Job not found' });
    }

    const updatedJob = { ...db.data.vacancies[index], ...req.body };
    db.data.vacancies[index] = updatedJob;
    await db.write();

    res.json(updatedJob);
});

// Delete Vacancy (Admin only)
router.delete('/:id', [verifyToken, verifyAdmin], async (req, res) => {
    const { id } = req.params;
    await db.read();
    const initialLength = db.data.vacancies.length;
    db.data.vacancies = db.data.vacancies.filter(j => j.id !== id);

    if (db.data.vacancies.length === initialLength) {
        return res.status(404).json({ message: 'Job not found' });
    }
    await db.write();

    res.json({ message: 'Job deleted' });
});

export default router;
