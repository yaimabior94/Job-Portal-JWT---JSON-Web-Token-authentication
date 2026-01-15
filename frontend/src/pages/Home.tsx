import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

interface JobSummary {
    id: string;
    title: string;
    company: string;
    location: string;
    type: string;
    salary: string;
}

const Home = () => {
    const [jobs, setJobs] = useState<JobSummary[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/jobs')
            .then(res => {
                setJobs(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    return (
        <div className="max-container">
            {/* Premium Hero Section */}
            <section className="relative pt-20 pb-32 overflow-hidden flex flex-col items-center text-center">
                <div className="animate-fade-in-up">
                    <span className="inline-block py-1 px-4 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-bold tracking-widest uppercase mb-6 border border-indigo-500/20">
                        Top Rated Careers
                    </span>
                    <h1 className="text-6xl md:text-8xl heading-premium mb-8 leading-[1.1]">
                        Find your next <br />
                        <span className="text-gradient-primary">Evolutionary</span> role
                    </h1>
                    <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed">
                        Seamlessly connecting the world's most innovative talent with industry-leading pioneers.
                        Join over 50,000+ professionals shaping the future.
                    </p>
                    <div className="flex items-center justify-center gap-6">
                        <Link to="/register" className="btn-premium btn-premium-primary px-10 py-4 text-lg">
                            Get Started
                        </Link>
                        <a href="#jobs" className="btn-premium btn-premium-outline px-10 py-4 text-lg">
                            Browse Jobs
                        </a>
                    </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-1/2 left-0 -translate-y-1/2 -z-10 w-64 h-64 bg-indigo-500/20 rounded-full blur-[120px] animate-pulse"></div>
                <div className="absolute top-1/2 right-0 -translate-y-1/2 -z-10 w-64 h-64 bg-rose-500/10 rounded-full blur-[120px] animate-pulse delay-700"></div>
            </section>

            {/* Jobs Section */}
            <section id="jobs" className="pb-32">
                <div className="flex items-end justify-between mb-12">
                    <div>
                        <h2 className="text-3xl font-bold heading-premium mb-2">Open Positions</h2>
                        <p className="text-slate-400">Discover opportunities that match your expertise</p>
                    </div>
                    <div className="text-sm text-slate-500 font-medium">
                        Showing <span className="text-white">{jobs.length}</span> vacancies
                    </div>
                </div>

                {loading ? (
                    <div className="flex-center py-32">
                        <div className="relative w-16 h-16">
                            <div className="absolute top-0 left-0 w-full h-full border-4 border-indigo-500/20 rounded-full"></div>
                            <div className="absolute top-0 left-0 w-full h-full border-4 border-t-indigo-500 rounded-full animate-spin"></div>
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {jobs.map((job, index) => (
                            <div key={job.id} className={`glass-card group p-8 flex flex-col animate-fade-in-up stagger-${(index % 5) + 1}`}>
                                <div className="flex items-start justify-between mb-8">
                                    <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-2xl group-hover:bg-indigo-500/10 transition-colors">
                                        🚀
                                    </div>
                                    <span className={`badge ${job.type === 'Full-time' ? 'badge-green' : 'badge-blue'}`}>
                                        {job.type}
                                    </span>
                                </div>

                                <div className="mb-8">
                                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">
                                        {job.title}
                                    </h3>
                                    <div className="flex items-center gap-3 text-sm text-slate-400">
                                        <span className="flex items-center gap-1.5">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16m-4 0h10" /></svg>
                                            {job.company}
                                        </span>
                                        <span className="w-1 h-1 rounded-full bg-slate-700"></span>
                                        <span className="flex items-center gap-1.5">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                            {job.location}
                                        </span>
                                    </div>
                                </div>

                                <div className="mt-auto pt-8 border-t border-white/5 flex items-center justify-between">
                                    <div className="text-lg font-bold text-white">
                                        {job.salary || '$80k - $120k'}
                                        <span className="text-xs text-slate-500 font-normal block">Annual Salary</span>
                                    </div>
                                    <Link to={`/jobs/${job.id}`} className="btn-premium btn-premium-primary px-6 py-2.5 text-sm">
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        ))}

                        {jobs.length === 0 && (
                            <div className="col-span-full glass-panel py-24 text-center animate-fade-in-up">
                                <div className="text-7xl mb-8 opacity-20">🔍</div>
                                <h3 className="text-2xl font-bold text-white mb-4">No vacancies discovered</h3>
                                <p className="text-slate-400 max-w-md mx-auto">We couldn't find any opportunities matching your search. Please check back later or modify your filters.</p>
                            </div>
                        )}
                    </div>
                )}
            </section>
        </div>
    );
};

export default Home;

