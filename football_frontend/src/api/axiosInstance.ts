import "axios";

declare module "axios" {
    interface InternalAxiosRequestConfig {
        metadata?: {
            startTime: number;
        };
    }
}

import axios from "axios";

const MIN_LOADING_MS = 500;

const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    timeout: 5000,
    headers: {
        "Content-Type": "application/json"
    }

})

axiosInstance.interceptors.request.use((config) => {
    config.metadata = { startTime: Date.now() };
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

axiosInstance.interceptors.response.use(async (response) => {
    const startTime = response.config.metadata?.startTime;
    if (startTime) {
        const elapsed = Date.now() - startTime;
        const remaining = MIN_LOADING_MS - elapsed;
        if (remaining > 0) {
            await new Promise((resolve) => setTimeout(resolve, remaining));
        }
        return response;
    }
    return response
});


export default axiosInstance;