import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api';

const Dashboard = () => {
    const { user } = useAuth();
    const [applications, setApplications] = useState<any[]>([]);
    const [jobs, setJobs] = useState<any[]>([]);

    // New Job Form State
    const [newJob, setNewJob] = useState({ title: '', company: '', location: '', type: 'Full-time', description: '', salary: '' });
    const [showForm, setShowForm] = useState(false);

    useEffect(() => {
        if (user?.role === 'member') {
            api.get('/applications/my-applications')
                .then(res => setApplications(res.data))
                .catch(err => console.error(err));
        } else if (user?.role === 'admin') {
            api.get('/jobs') // Re-using public list for summary
                .then(res => setJobs(res.data))
                .catch(err => console.error(err));
            // Could also fetch all applications using /applications/all if needed
        }
    }, [user]);

    const handleCreateJob = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await api.post('/jobs', newJob);
            setJobs([...jobs, res.data]);
            setShowForm(false);
            setNewJob({ title: '', company: '', location: '', type: 'Full-time', description: '', salary: '' });
        } catch (err) {
            console.error(err);
        }
    };

    const handleDeleteJob = async (id: string) => {
        if (!confirm('Are you sure?')) return;
        try {
            await api.delete(`/jobs/${id}`);
            setJobs(jobs.filter(j => j.id !== id));
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

            {user?.role === 'member' && (
                <div>
                    <h2 className="text-xl font-semibold mb-4">My Applications</h2>
                    <div className="bg-white rounded shadow overflow-hidden">
                        <table className="min-w-full">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="py-2 px-4 text-left">Job</th>
                                    <th className="py-2 px-4 text-left">Company</th>
                                    <th className="py-2 px-4 text-left">Status</th>
                                    <th className="py-2 px-4 text-left">Applied At</th>
                                </tr>
                            </thead>
                            <tbody>
                                {applications.map(app => (
                                    <tr key={app.id} className="border-t">
                                        <td className="py-2 px-4">{app.jobTitle}</td>
                                        <td className="py-2 px-4">{app.company}</td>
                                        <td className="py-2 px-4">
                                            <span className={`px-2 py-1 rounded text-sm ${app.status === 'pending' ? 'bg-yellow-100' : 'bg-green-100'}`}>
                                                {app.status}
                                            </span>
                                        </td>
                                        <td className="py-2 px-4">{new Date(app.appliedAt).toLocaleDateString()}</td>
                                    </tr>
                                ))}
                                {applications.length === 0 && <tr><td colSpan={4} className="p-4 text-center">No applications yet.</td></tr>}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {user?.role === 'admin' && (
                <div>
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-semibold">Manage Jobs</h2>
                        <button onClick={() => setShowForm(!showForm)} className="bg-green-600 text-white px-4 py-2 rounded">
                            {showForm ? 'Cancel' : 'Post New Job'}
                        </button>
                    </div>

                    {showForm && (
                        <div className="bg-white p-6 rounded shadow mb-6">
                            <form onSubmit={handleCreateJob}>
                                <div className="grid grid-cols-2 gap-4 mb-4">
                                    <input placeholder="Title" className="border p-2 rounded" value={newJob.title} onChange={e => setNewJob({ ...newJob, title: e.target.value })} required />
                                    <input placeholder="Company" className="border p-2 rounded" value={newJob.company} onChange={e => setNewJob({ ...newJob, company: e.target.value })} required />
                                    <input placeholder="Location" className="border p-2 rounded" value={newJob.location} onChange={e => setNewJob({ ...newJob, location: e.target.value })} />
                                    <select className="border p-2 rounded" value={newJob.type} onChange={e => setNewJob({ ...newJob, type: e.target.value })}>
                                        <option>Full-time</option>
                                        <option>Part-time</option>
                                        <option>Contract</option>
                                    </select>
                                    <input placeholder="Salary" className="border p-2 rounded" value={newJob.salary} onChange={e => setNewJob({ ...newJob, salary: e.target.value })} />
                                </div>
                                <textarea placeholder="Description" className="w-full border p-2 rounded mb-4" rows={4} value={newJob.description} onChange={e => setNewJob({ ...newJob, description: e.target.value })}></textarea>
                                <button className="bg-blue-600 text-white px-6 py-2 rounded">Post Job</button>
                            </form>
                        </div>
                    )}

                    <div className="space-y-4">
                        {jobs.map(job => (
                            <div key={job.id} className="bg-white p-4 rounded shadow flex justify-between items-center">
                                <div>
                                    <h3 className="font-bold">{job.title}</h3>
                                    <p className="text-sm text-gray-600">{job.company}</p>
                                </div>
                                <button onClick={() => handleDeleteJob(job.id)} className="text-red-500 hover:text-red-700">Delete</button>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
