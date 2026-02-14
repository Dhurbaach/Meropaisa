import axios from 'axios';
import { BASE_URL } from './apiPaths';

const axiosInstance = axios.create({
    baseURL: BASE_URL,
    timeout: 20000, // Set a timeout for requests (optional)
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    },
});

//Request Interceptor
axiosInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token'); // Assuming you store the token in localStorage
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    }
    , (error) => {
        return Promise.reject(error);
    }
);

//Resposne Interceptor
axiosInstance.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        // Handle specific error status codes

        if (error.response) {
            if (error.response.status === 401) {
                //Redirect to login page
                window.location.href = '/login';
            } else if (error.response.status === 500) {
                console.error('Server error:', error.response.data);
            }
        } else if (error.code === 'ECONNABORTED') {
            console.error('Request timeout:', error.message);
        }
        return Promise.reject(error);
    }
);

export default axiosInstance;