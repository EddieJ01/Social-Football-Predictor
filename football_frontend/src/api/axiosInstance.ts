import axios from "axios";

const MIN_LOADING_MS = 500;

const axiosInstance = axios.create({
    baseURL: "http://localhost:8000",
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
    const elapsed = Date.now() - response.config.metadata.startTime;
    const remaining = MIN_LOADING_MS - elapsed;
    if (remaining > 0) {
        await new Promise((resolve) => setTimeout(resolve, remaining));
    }
    return response;
});


export default axiosInstance;