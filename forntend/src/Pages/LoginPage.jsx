import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export function LoginPage() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const from = location.state?.from?.pathname || '/dashboard';

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage(null);
        setIsSubmitting(true);

        try {
            await login(email, password);
            navigate(from, { replace: true });
        } catch (err) {
            const status = err.response?.status;

            if (status === 401) {
                setErrorMessage('Email atau password yang Anda masukkan salah. Silakan coba lagi.');
            } else if (status === 429) {
                setErrorMessage(
                    'Terlalu banyak percobaan login dalam waktu singkat. Mohon tunggu beberapa saat sebelum mencoba lagi.'
                );
            } else {
                setErrorMessage('Terjadi gangguan pada server atau jaringan. Silakan coba beberapa saat lagi.');
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <main className="login-card">
            <h1>Masuk ke Akun</h1>

            {errorMessage && (
                <div role="alert" className="alert-error">
                    {errorMessage}
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nama@domain.com"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        type="password"
                        required
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                    />
                </div>

                <button type="submit" disabled={isSubmitting} className="btn-primary">
                    {isSubmitting ? 'Memproses...' : 'Login'}
                </button>
            </form>
        </main>
    );
}