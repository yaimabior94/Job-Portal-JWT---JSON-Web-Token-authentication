import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import db from '../db.js';
import { verifyToken, verifyMember, verifyAdmin } from '../middleware/auth.js';

const router = express.Router();

// Apply for a job (Member only)
router.post('/', [verifyToken, verifyMember], async (req, res) => {
    const { jobId, coverLetter } = req.body;
    const userId = req.userId;

    if (!jobId) {
        return res.status(400).json({ message: 'Job ID is required' });
    }

    await db.read();
    // Check if job exists
    const job = db.data.vacancies.find(j => j.id === jobId);
    if (!job) return res.status(404).json({ message: 'Job not found' });

    // Check if already applied
    const existingApp = db.data.applications.find(a => a.jobId === jobId && a.userId === userId);
    if (existingApp) {
        return res.status(400).json({ message: 'Already applied for this job' });
    }

    const application = {
        id: uuidv4(),
        jobId,
        userId,
        coverLetter,
        status: 'pending',
        appliedAt: new Date().toISOString()
    };

    db.data.applications.push(application);
    await db.write();

    res.status(201).json({ message: 'Application submitted successfully' });
});

// View My Applications (Member)
router.get('/my-applications', [verifyToken, verifyMember], async (req, res) => {
    await db.read();
    const myApps = db.data.applications.filter(a => a.userId === req.userId);
    // Enrich with job details?
    const enrichedApps = myApps.map(app => {
        const job = db.data.vacancies.find(j => j.id === app.jobId);
        return { ...app, jobTitle: job?.title, company: job?.company };
    });
    res.json(enrichedApps);
});

// View All Applications (Admin)
router.get('/all', [verifyToken, verifyAdmin], async (req, res) => {
    await db.read();
    const apps = db.data.applications;

    // Enrich with user and job info
    const enrichedApps = apps.map(app => {
        const job = db.data.vacancies.find(j => j.id === app.jobId);
        const user = db.data.users.find(u => u.id === app.userId);
        return {
            ...app,
            jobTitle: job?.title,
            applicantName: user?.username
        };
    });
    res.json(enrichedApps);
});

export default router;
