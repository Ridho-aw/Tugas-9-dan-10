import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api, setAxiosAuthHandlers, setMemoryAccessToken } from '../api/axios.js';

const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
    const [accessToken, setAccessToken] = useState(null);
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    const clearAuth = useCallback(() => {
        setAccessToken(null);
        setUser(null);
        setMemoryAccessToken(null);
    }, []);

    useEffect(() => {
        setAxiosAuthHandlers({
            onRefreshed: (newToken) => setAccessToken(newToken),
            onFailure: clearAuth,
        });
    }, [clearAuth]);

    useEffect(() => {
        let isMounted = true;

        const restoreSession = async () => {
            try {
                const { data } = await api.post('/auth/refresh');
                if (!isMounted) return;

                setMemoryAccessToken(data.accessToken);
                setAccessToken(data.accessToken);

                const meRes = await api.get('/auth/me');
                if (!isMounted) return;

                setUser(meRes.data);
            } catch {
                if (!isMounted) return;
                clearAuth();
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };

        restoreSession();

        return () => {
            isMounted = false;
        };
    }, [clearAuth]);

    const login = async (email, password) => {
        const { data } = await api.post('/auth/login', {
            email,
            password,
        });
        setMemoryAccessToken(data.accessToken);
        setAccessToken(data.accessToken);
        setUser(data.user);
    };

    const logout = async () => {
        try {
            await api.post('/auth/logout');
        } finally {
            clearAuth();
        }
    };

    return (
        <AuthContext.Provider
            value={{
                accessToken,
                user,
                isLoading,
                isAuthenticated: Boolean(accessToken && user),
                login,
                logout,
            }}
        >
            {isLoading ? (
                <div className="center-screen">Memulihkan sesi Anda...</div>
            ) : (
                children
            )}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) {
        throw new Error('useAuth harus digunakan di dalam AuthProvider');
    }
    return ctx;
}