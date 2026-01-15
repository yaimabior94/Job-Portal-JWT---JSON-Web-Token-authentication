import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api';

const Dashboard = () => {
    const { user } = useAuth();
    const [applications, setApplications] = useState<any[]>([]);
    const [jobs, setJobs] = useState<any[]>([]);

    // New Job Form State
    const [newJob, setNewJob] = useState({ title: '', company: '', location: '', type: 'Full-time', description: '', salary: '' });
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        if (user?.role === 'member') {
            api.get('/applications/my-applications')
                .then(res => {
                    setApplications(res.data);
                    setLoading(false);
                })
                .catch(err => {
                    console.error(err);
                    setLoading(false);
                });
        } else if (user?.role === 'admin') {
            api.get('/jobs')
                .then(res => {
                    setJobs(res.data);
                    setLoading(false);
                })
                .catch(err => {
                    console.error(err);
                    setLoading(false);
                });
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
        if (!confirm('Are you sure you want to delete this job?')) return;
        try {
            await api.delete(`/jobs/${id}`);
            setJobs(jobs.filter(j => j.id !== id));
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="max-container animate-fade-in-up">
            <header className="mb-16">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-extrabold heading-premium mb-4">Dashboard</h1>
                        <p className="text-slate-400">Manage your profile and track your professional activity.</p>
                    </div>
                    <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                        <div className="w-12 h-12 rounded-full bg-indigo-500/20 flex items-center justify-center text-xl">👤</div>
                        <div>
                            <div className="text-sm font-bold text-white uppercase tracking-wider">{user?.role} Account</div>
                            <div className="text-xs text-slate-500">Active Session</div>
                        </div>
                    </div>
                </div>
            </header>

            {loading ? (
                <div className="flex-center py-40">
                    <div className="relative w-16 h-16">
                        <div className="absolute top-0 left-0 w-full h-full border-4 border-indigo-500/20 rounded-full"></div>
                        <div className="absolute top-0 left-0 w-full h-full border-4 border-t-indigo-500 rounded-full animate-spin"></div>
                    </div>
                </div>
            ) : (
                <div className="space-y-12">
                    {user?.role === 'member' && (
                        <div className="glass-panel overflow-hidden border-white/5 shadow-2xl">
                            <div className="px-8 py-6 border-b border-white/5 bg-white/[0.02] flex items-center justify-between">
                                <h2 className="text-xl font-bold text-white">Submitted Applications</h2>
                                <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-bold uppercase">{applications.length} Total</span>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="bg-white/[0.01]">
                                            <th className="px-8 py-5 text-left text-xs font-bold uppercase tracking-widest text-slate-500">Position</th>
                                            <th className="px-8 py-5 text-left text-xs font-bold uppercase tracking-widest text-slate-500">Industry Partner</th>
                                            <th className="px-8 py-5 text-left text-xs font-bold uppercase tracking-widest text-slate-500">Status</th>
                                            <th className="px-8 py-5 text-right text-xs font-bold uppercase tracking-widest text-slate-500">Applied On</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5">
                                        {applications.map((app, index) => (
                                            <tr key={app.id} className={`hover:bg-white/[0.02] transition-colors group animate-fade-in-up stagger-${(index % 5) + 1}`}>
                                                <td className="px-8 py-6">
                                                    <div className="font-bold text-white group-hover:text-indigo-400 transition-colors">{app.jobTitle}</div>
                                                </td>
                                                <td className="px-8 py-6 text-slate-400 font-medium">{app.company}</td>
                                                <td className="px-8 py-6">
                                                    <span className={`badge ${app.status === 'pending' ? 'badge-blue' : 'badge-green'}`}>
                                                        {app.status}
                                                    </span>
                                                </td>
                                                <td className="px-8 py-6 text-right text-slate-500 text-sm">
                                                    {new Date(app.appliedAt).toLocaleDateString()}
                                                </td>
                                            </tr>
                                        ))}
                                        {applications.length === 0 && (
                                            <tr>
                                                <td colSpan={4} className="px-8 py-20 text-center text-slate-500 italic">
                                                    No applications discovered in your history.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {user?.role === 'admin' && (
                        <div className="space-y-8">
                            <div className="flex items-center justify-between">
                                <h2 className="text-2xl font-bold heading-premium">Managed Vacancies</h2>
                                <button
                                    onClick={() => setShowForm(!showForm)}
                                    className={`btn-premium ${showForm ? 'btn-premium-outline' : 'btn-premium-primary'} px-8`}
                                >
                                    {showForm ? 'Close Editor' : 'Create New Vacancy'}
                                </button>
                            </div>

                            {showForm && (
                                <div className="glass-panel p-10 animate-fade-in-up border-indigo-500/20 bg-indigo-500/[0.01]">
                                    <form onSubmit={handleCreateJob} className="space-y-8">
                                        <div className="grid md:grid-cols-2 gap-8">
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Position Title</label>
                                                <input className="input-premium" value={newJob.title} onChange={e => setNewJob({ ...newJob, title: e.target.value })} placeholder="e.g. Senior Cloud Architect" required />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Company Entity</label>
                                                <input className="input-premium" value={newJob.company} onChange={e => setNewJob({ ...newJob, company: e.target.value })} placeholder="e.g. Innovate Corp" required />
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Location</label>
                                                <input className="input-premium" value={newJob.location} onChange={e => setNewJob({ ...newJob, location: e.target.value })} placeholder="e.g. Remote, UK" />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Engagement Type</label>
                                                <select className="input-premium appearance-none" value={newJob.type} onChange={e => setNewJob({ ...newJob, type: e.target.value })}>
                                                    <option>Full-time</option>
                                                    <option>Part-time</option>
                                                    <option>Contract</option>
                                                </select>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Annual Salary Range</label>
                                                <input className="input-premium" value={newJob.salary} onChange={e => setNewJob({ ...newJob, salary: e.target.value })} placeholder="e.g. $140k - $180k" />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Detailed Requirements</label>
                                            <textarea className="input-premium min-h-[150px] resize-none" value={newJob.description} onChange={e => setNewJob({ ...newJob, description: e.target.value })} placeholder="Describe the ideal candidate and role expectations..." required></textarea>
                                        </div>
                                        <button className="btn-premium btn-premium-primary w-full py-4 text-lg font-bold uppercase tracking-[0.2em]">Publish Vacancy</button>
                                    </form>
                                </div>
                            )}

                            <div className="grid gap-6">
                                {jobs.map((job, index) => (
                                    <div key={job.id} className={`glass-panel p-8 flex items-center justify-between hover:bg-white/[0.02] transition-colors border-white/5 animate-fade-in-up stagger-${(index % 5) + 1}`}>
                                        <div className="flex items-center gap-6">
                                            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-xl">📋</div>
                                            <div>
                                                <h3 className="text-lg font-extrabold text-white">{job.title}</h3>
                                                <div className="flex items-center gap-3 text-sm text-slate-500">
                                                    <span className="font-medium text-slate-400">{job.company}</span>
                                                    <span>•</span>
                                                    <span>{job.location}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <button onClick={() => handleDeleteJob(job.id)} className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-500 hover:bg-rose-500 hover:text-white transition-all">
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                            </button>
                                        </div>
                                    </div>
                                ))}
                                {jobs.length === 0 && (
                                    <div className="glass-panel py-20 text-center opacity-40 italic">
                                        The recruitment queue is currently empty.
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Dashboard;

