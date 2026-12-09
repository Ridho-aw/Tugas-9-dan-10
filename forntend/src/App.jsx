import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import { ProtectedRoute } from './component/ProtectedRoute.jsx';
import { LoginPage } from './Pages/LoginPage.jsx';
import { Navbar } from './component/Navbar.jsx';

function DashboardPage() {
    return (
        <>
            <Navbar />
            <div className="page-content">
                <h2>Dashboard Pengguna</h2>
                <p>Anda berhasil login. Coba reload halaman ini — sesi Anda akan tetap aktif.</p>
            </div>
        </>
    );
}

function AdminPage() {
    return (
        <>
            <Navbar />
            <div className="page-content">
                <h2>Panel Admin</h2>
                <p>Halaman ini hanya tampil untuk pengguna dengan role ADMIN.</p>
            </div>
        </>
    );
}

export function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Routes>
                    <Route path="/login" element={<LoginPage />} />

                    <Route element={<ProtectedRoute />}>
                        <Route path="/dashboard" element={<DashboardPage />} />
                    </Route>

                    <Route element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
                        <Route path="/admin" element={<AdminPage />} />
                    </Route>

                    <Route path="*" element={<Navigate to="/dashboard" replace />} />
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;