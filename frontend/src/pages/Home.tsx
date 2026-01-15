import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

interface JobSummary {
    id: string;
    title: string;
    company: string;
    location: string;
    type: string;
}

const Home = () => {
    const [jobs, setJobs] = useState<JobSummary[]>([]);

    useEffect(() => {
        api.get('/jobs')
            .then(res => setJobs(res.data))
            .catch(err => console.error(err));
    }, []);

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Latest Job Vacancies</h1>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {jobs.map(job => (
                    <div key={job.id} className="bg-white p-6 rounded shadow hover:shadow-lg transition">
                        <h2 className="text-xl font-semibold mb-2">{job.title}</h2>
                        <p className="text-gray-600 mb-2">{job.company}</p>
                        <div className="flex justify-between text-sm text-gray-500 mb-4">
                            <span>{job.location}</span>
                            <span>{job.type}</span>
                        </div>
                        <Link to={`/jobs/${job.id}`} className="block text-center bg-blue-100 text-blue-600 py-2 rounded hover:bg-blue-200">
                            View Details
                        </Link>
                    </div>
                ))}
                {jobs.length === 0 && <p>No jobs found.</p>}
            </div>
        </div>
    );
};

export default Home;
