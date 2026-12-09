import axios from 'axios';

export const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
    withCredentials: true,
});

let accessTokenMemory = null;
let onAuthFailure = null;
let onTokenRefreshed = null;

export const setAxiosAuthHandlers = (handlers) => {
    onTokenRefreshed = handlers.onRefreshed;
    onAuthFailure = handlers.onFailure;
};

export const setMemoryAccessToken = (token) => {
    accessTokenMemory = token;
};

api.interceptors.request.use((config) => {
    if (accessTokenMemory && config.headers) {
        config.headers.Authorization = `Bearer ${accessTokenMemory}`;
    }
    return config;
});

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
    failedQueue.forEach((prom) => {
        if (error) {
            prom.reject(error);
        } else if (token) {
            prom.resolve(token);
        }
    });
    failedQueue = [];
};

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;
        const requestUrl = originalRequest?.url || '';

        const isExcludedEndpoint =
            requestUrl.includes('/auth/refresh') || requestUrl.includes('/auth/login');

        if (
            error.response?.status === 401 &&
            originalRequest &&
            !originalRequest._retry &&
            !isExcludedEndpoint
        ) {
            if (isRefreshing) {
                return new Promise((resolve, reject) => {
                    failedQueue.push({ resolve, reject });
                }).then((newToken) => {
                    if (originalRequest.headers) {
                        originalRequest.headers.Authorization = `Bearer ${newToken}`;
                    }
                    return api(originalRequest);
                });
            }

            originalRequest._retry = true;
            isRefreshing = true;

            try {
                const { data } = await api.post('/auth/refresh');
                const newToken = data.accessToken;

                setMemoryAccessToken(newToken);
                onTokenRefreshed?.(newToken);
                processQueue(null, newToken);

                if (originalRequest.headers) {
                    originalRequest.headers.Authorization = `Bearer ${newToken}`;
                }
                return api(originalRequest);
            } catch (refreshError) {
                processQueue(refreshError, null);
                setMemoryAccessToken(null);
                onAuthFailure?.();
                return Promise.reject(refreshError);
            } finally {
                isRefreshing = false;
            }
        }

        return Promise.reject(error);
    }
);