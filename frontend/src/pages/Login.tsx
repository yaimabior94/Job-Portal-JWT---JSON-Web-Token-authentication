import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const res = await api.post('/auth/login', { username, password });
            login(res.data.token, res.data.role);
            navigate('/');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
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
                            🔐
                        </div>
                        <h2 className="text-4xl font-extrabold heading-premium mb-6">Security Simplified</h2>
                        <p className="text-lg text-slate-400 leading-relaxed mb-8">
                            Join our secure network of elite professionals and unlock access to the world's most desirable careers.
                        </p>
                        <div className="flex items-center gap-4 text-sm text-slate-500">
                            <span className="flex items-center gap-2">
                                <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                                256-bit Encryption
                            </span>
                        </div>
                    </div>
                    {/* Background Accents */}
                    <div className="absolute bottom-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-[80px]"></div>
                </div>

                {/* Form Side */}
                <div className="p-12 relative flex flex-col justify-center">
                    <header className="mb-10">
                        <h2 className="text-3xl font-bold text-white mb-2">Welcome Back</h2>
                        <p className="text-slate-400">Please enter your details to sign in.</p>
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
                                placeholder="name@company.com"
                                value={username}
                                onChange={e => setUsername(e.target.value)}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <div className="flex justify-between items-center ml-1">
                                <label className="text-sm font-medium text-slate-300">Password</label>
                                <a href="#" className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors">Forgot Password?</a>
                            </div>
                            <input
                                type="password"
                                className="input-premium"
                                placeholder="••••••••"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        <button type="submit" className="btn-premium btn-premium-primary w-full py-4 text-lg mt-4 disabled:opacity-50" disabled={loading}>
                            {loading ? (
                                <div className="flex items-center gap-3">
                                    <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                                    Signing in...
                                </div>
                            ) : 'Sign In'}
                        </button>
                    </form>

                    <footer className="mt-10 text-center text-sm text-slate-400">
                        New here? <Link to="/register" className="text-indigo-400 font-bold hover:text-indigo-300 transition-colors">Create account</Link>
                    </footer>
                </div>
            </div>
        </div>
    );
};

export default Login;

