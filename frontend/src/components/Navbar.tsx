import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { isAuthenticated, user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-[1000] w-[95%] max-w-[1200px]">
            <div className="glass-panel px-8 py-4 flex items-center justify-between border-white/5 shadow-2xl">
                <div className="flex items-center gap-12">
                    <Link to="/" className="text-2xl font-black tracking-tighter no-underline bg-gradient-to-r from-indigo-400 via-purple-500 to-rose-400 bg-clip-text text-transparent hover:scale-105 transition-transform active:scale-95">
                        JobPortal
                    </Link>
                    <div className="hidden md:flex items-center gap-8">
                        <Link to="/" className="text-sm font-bold tracking-wide text-slate-400 hover:text-white transition-colors no-underline uppercase">Browse Jobs</Link>
                        {isAuthenticated && (
                            <Link to="/dashboard" className="text-sm font-bold tracking-wide text-slate-400 hover:text-white transition-colors no-underline uppercase">Dashboard</Link>
                        )}
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    {isAuthenticated ? (
                        <div className="flex items-center gap-6">
                            <span className="text-sm text-slate-400">
                                <span className="opacity-60">Role: </span>
                                <strong className="text-indigo-400 font-semibold uppercase tracking-wider">{user?.role}</strong>
                            </span>
                            <button onClick={handleLogout} className="btn-premium btn-premium-outline px-6 py-2 text-sm text-rose-400 hover:bg-rose-500/10 border-rose-500/20">
                                Logout
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-4">
                            <Link to="/login" className="btn-premium btn-premium-outline px-6 py-2 text-sm">
                                Sign In
                            </Link>
                            <Link to="/register" className="btn-premium btn-premium-primary px-6 py-2 text-sm">
                                Join Now
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

