import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function Navbar() {
    const { user, logout } = useAuth();

    return (
        <nav className="navbar">
            <div className="nav-links">
                <Link to="/dashboard">Dashboard</Link>

                {user?.role === 'ADMIN' && (
                    <Link to="/admin" className="admin-link">
                        Panel Admin
                    </Link>
                )}
            </div>

            <div className="nav-user">
                <span>
                    {user?.email} ({user?.role})
                </span>
                <button onClick={logout} className="btn-logout">
                    Logout
                </button>
            </div>
        </nav>
    );
}