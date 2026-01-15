import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../context/AuthContext';

const JobDetail = () => {
    const { id } = useParams();
    const [job, setJob] = useState<any>(null);
    const { user } = useAuth();
    const [coverLetter, setCoverLetter] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        api.get(`/jobs/${id}`)
            .then(res => setJob(res.data))
            .catch(err => console.error(err));
    }, [id]);

    const handleApply = async () => {
        try {
            await api.post('/applications', { jobId: id, coverLetter });
            alert('Applied successfully!');
            navigate('/dashboard');
        } catch (err: any) {
            alert(err.response?.data?.message || 'Failed to apply');
        }
    };

    if (!job) return <div>Loading...</div>;

    return (
        <div className="bg-white p-8 rounded shadow max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold mb-4">{job.title}</h1>
            <h2 className="text-xl text-gray-600 mb-4">{job.company} - {job.location}</h2>
            <div className="mb-4">
                <span className="bg-gray-200 px-3 py-1 rounded text-sm">{job.type}</span>
                <span className="ml-2 bg-gray-200 px-3 py-1 rounded text-sm">{job.salary}</span>
            </div>
            <p className="text-gray-700 mb-6 whitespace-pre-line">{job.description}</p>

            {user?.role === 'member' && (
                <div className="border-t pt-6">
                    <h3 className="text-lg font-bold mb-4">Apply for this Job</h3>
                    <textarea
                        className="w-full border p-2 rounded mb-4"
                        rows={4}
                        placeholder="Cover Letter"
                        value={coverLetter}
                        onChange={e => setCoverLetter(e.target.value)}
                    />
                    <button
                        onClick={handleApply}
                        className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
                    >
                        Submit Application
                    </button>
                </div>
            )}
            {user?.role === 'admin' && (
                <p className="text-gray-500 italic">Admin view: You can edit this job in Dashboard.</p>
            )}
        </div>
    );
};

export default JobDetail;
