import axios from "axios";
import { tokenStore } from "./tokenStore";

const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000",
    headers: {
        "Content-Type": "application/json",
    },
});

// Request Interceptor
axiosInstance.interceptors.request.use(
    (request) => {
        const accessToken = tokenStore.getAccessToken();
        if (accessToken) {
            request.headers["Authorization"] = `Bearer ${accessToken}`;
        }
        return request;
    },
    (error) => Promise.reject(error)
);

// Response Interceptor
axiosInstance.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;
        if (error.response?.status === 401 && !originalRequest._retry) {
                originalRequest._retry = true;
                try {
                    const authHeader = localStorage.getItem("refreshToken");
                    if (!authHeader) {
                        throw new Error("No refresh token available");
                    }
                    
                    const baseUrl = import.meta.env.VITE_API_URL || "http://localhost:3000";
                    const res = await axios.get(`${baseUrl}/getAccessToken`, {
                        headers: { Authorization: `Bearer ${authHeader}` },
                    });

                    if (res.data.success) {
                        tokenStore.setAccessToken(res.data.accessToken);
                        originalRequest.headers["Authorization"] = `Bearer ${res.data.accessToken}`;
                        return axiosInstance(originalRequest);
                    }
                } catch (refreshError) {
                    console.error("Token refresh failed", refreshError);
                }
            localStorage.removeItem("refreshToken");
        }
        return Promise.reject(error);
    }
);

export default axiosInstance;
