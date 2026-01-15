import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';

const Register = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState<'admin' | 'member'>('member');
    const navigate = useNavigate();
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await api.post('/auth/register', { username, password, role });
            navigate('/login');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-container flex items-center justify-center min-h-[80vh] py-20 px-4">
            <div className="glass-panel w-full max-w-[1000px] grid md:grid-cols-2 overflow-hidden animate-fade-in-up shadow-2xl">
                {/* Visual Side */}
                <div className="hidden md:flex relative flex-col justify-center p-12 bg-indigo-600/10 border-r border-white/5 overflow-hidden">
                    <div className="relative z-10">
                        <div className="w-16 h-16 rounded-2xl bg-indigo-500/20 flex items-center justify-center text-3xl mb-8 animate-float">
                            ✨
                        </div>
                        <h2 className="text-4xl font-extrabold heading-premium mb-6">Start Your Journey</h2>
                        <p className="text-lg text-slate-400 leading-relaxed mb-8">
                            Discover a world of opportunities. Create your professional profile and connect with top employers today.
                        </p>
                        <ul className="space-y-4 text-sm text-slate-400">
                            <li className="flex items-center gap-3">
                                <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                Verified Job Listings
                            </li>
                            <li className="flex items-center gap-3">
                                <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                Direct Communication
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Form Side */}
                <div className="p-12 relative flex flex-col justify-center">
                    <header className="mb-10">
                        <h2 className="text-3xl font-bold text-white mb-2">Create Account</h2>
                        <p className="text-slate-400">Join our community of professionals.</p>
                    </header>

                    {error && (
                        <div className="mb-8 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm flex items-center gap-3 animate-fade-in-up">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300 ml-1">Username</label>
                            <input
                                type="text"
                                className="input-premium"
                                placeholder="Choose a username"
                                value={username}
                                onChange={e => setUsername(e.target.value)}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300 ml-1">Password</label>
                            <input
                                type="password"
                                className="input-premium"
                                placeholder="••••••••"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        <div className="space-y-3">
                            <label className="text-sm font-medium text-slate-300 ml-1">Account Purpose</label>
                            <div className="grid grid-cols-2 gap-4">
                                <button
                                    type="button"
                                    onClick={() => setRole('member')}
                                    className={`btn-premium text-sm py-3 transition-all ${role === 'member' ? 'btn-premium-primary' : 'btn-premium-outline'}`}
                                >
                                    Finding Work
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setRole('admin')}
                                    className={`btn-premium text-sm py-3 transition-all ${role === 'admin' ? 'btn-premium-primary' : 'btn-premium-outline'}`}
                                >
                                    Hiring Talent
                                </button>
                            </div>
                        </div>
                        <button type="submit" className="btn-premium btn-premium-primary w-full py-4 text-lg mt-4 disabled:opacity-50" disabled={loading}>
                            {loading ? (
                                <div className="flex items-center gap-3">
                                    <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                                    Creating...
                                </div>
                            ) : 'Join Now'}
                        </button>
                    </form>

                    <footer className="mt-10 text-center text-sm text-slate-400">
                        Already dynamic? <Link to="/login" className="text-indigo-400 font-bold hover:text-indigo-300 transition-colors">Sign in</Link>
                    </footer>
                </div>
            </div>
        </div>
    );
};

export default Register;

