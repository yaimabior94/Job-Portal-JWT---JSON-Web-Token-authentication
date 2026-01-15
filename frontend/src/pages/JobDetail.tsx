import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../context/AuthContext';

const JobDetail = () => {
    const { id } = useParams();
    const [job, setJob] = useState<any>(null);
    const { user } = useAuth();
    const [coverLetter, setCoverLetter] = useState('');
    const [isApplying, setIsApplying] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        api.get(`/jobs/${id}`)
            .then(res => setJob(res.data))
            .catch(err => console.error(err));
    }, [id]);

    const handleApply = async () => {
        if (!coverLetter.trim()) {
            alert('Please provide a cover letter');
            return;
        }
        setIsApplying(true);
        try {
            await api.post('/applications', { jobId: id, coverLetter });
            alert('Applied successfully!');
            navigate('/dashboard');
        } catch (err: any) {
            alert(err.response?.data?.message || 'Failed to apply');
        } finally {
            setIsApplying(false);
        }
    };

    if (!job) return (
        <div className="max-container flex-center min-vh-60">
            <div className="relative w-16 h-16">
                <div className="absolute top-0 left-0 w-full h-full border-4 border-indigo-500/20 rounded-full"></div>
                <div className="absolute top-0 left-0 w-full h-full border-4 border-t-indigo-500 rounded-full animate-spin"></div>
            </div>
        </div>
    );

    return (
        <div className="max-container pb-20 animate-fade-in-up">
            <div className="glass-panel overflow-hidden">
                {/* Header Section */}
                <div className="p-12 md:p-16 border-b border-white/5 bg-white/[0.02]">
                    <div className="flex flex-col md:flex-row justify-between items-start gap-8">
                        <div>
                            <div className="flex items-center gap-4 mb-6">
                                <button onClick={() => navigate(-1)} className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 transition-colors">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                                </button>
                                <span className="text-sm font-bold tracking-widest text-indigo-400 uppercase">Vacancy Details</span>
                            </div>
                            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight max-w-2xl">{job.title}</h1>
                            <div className="flex flex-wrap gap-6 items-center">
                                <div className="flex items-center gap-2.5 px-4 py-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-semibold">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16m-4 0h10" /></svg>
                                    {job.company}
                                </div>
                                <div className="flex items-center gap-2 text-slate-400">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                    {job.location}
                                </div>
                                <div className="flex items-center gap-2 text-slate-400">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                    {job.type}
                                </div>
                            </div>
                        </div>
                        <div className="md:text-right bg-white/5 p-6 rounded-2xl border border-white/5 min-w-[200px]">
                            <div className="text-3xl font-bold text-white mb-1">{job.salary || '$120k'}</div>
                            <div className="text-sm text-slate-500 uppercase tracking-widest font-bold">Annual Base</div>
                            <div className="mt-4 pt-4 border-t border-white/5 text-xs text-slate-500">
                                Posted on {new Date(job.postedAt || Date.now()).toLocaleDateString()}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Content Section */}
                <div className="p-12 md:p-16 grid lg:grid-cols-3 gap-16">
                    <div className="lg:col-span-2">
                        <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-3">
                            <span className="w-1.5 h-6 bg-indigo-500 rounded-full"></span>
                            Role Description
                        </h3>
                        <div className="prose prose-invert max-w-none text-slate-400 leading-relaxed text-lg whitespace-pre-line">
                            {job.description}
                        </div>
                    </div>

                    <div className="space-y-8">
                        {user?.role === 'member' && (
                            <div className="glass-panel p-8 border-indigo-500/20 bg-indigo-500/[0.02]">
                                <h3 className="text-xl font-bold text-white mb-4">Interested?</h3>
                                <p className="text-sm text-slate-400 mb-8">Ready to take the next step in your career? Submit your application below.</p>
                                <div className="space-y-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Cover Letter</label>
                                        <textarea
                                            className="input-premium min-h-[150px] text-sm resize-none"
                                            placeholder="Introduce yourself and your expertise..."
                                            value={coverLetter}
                                            onChange={e => setCoverLetter(e.target.value)}
                                        />
                                    </div>
                                    <button
                                        onClick={handleApply}
                                        disabled={isApplying}
                                        className="btn-premium btn-premium-primary w-full py-4 uppercase tracking-widest text-sm font-bold"
                                    >
                                        {isApplying ? 'Processing...' : 'Submit Application'}
                                    </button>
                                </div>
                            </div>
                        )}

                        {user?.role === 'admin' && (
                            <div className="glass-panel p-8 border-amber-500/20 bg-amber-500/[0.02]">
                                <p className="text-amber-400 font-bold flex items-center gap-2 mb-2">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                                    Admin Access
                                </p>
                                <p className="text-sm text-slate-400 leading-relaxed">
                                    You are viewing this as an administrator. Management tools are available in the Dashboard.
                                </p>
                            </div>
                        )}

                        {!user && (
                            <div className="glass-panel p-8 text-center bg-white/[0.02]">
                                <h3 className="text-xl font-bold text-white mb-4">Join to Apply</h3>
                                <p className="text-sm text-slate-400 mb-8">Sign in or create an account to start your application process.</p>
                                <div className="flex flex-col gap-4">
                                    <button onClick={() => navigate('/login')} className="btn-premium btn-premium-primary w-full py-3">Login to Apply</button>
                                    <button onClick={() => navigate('/register')} className="btn-premium btn-premium-outline w-full py-3">Create Account</button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default JobDetail;

