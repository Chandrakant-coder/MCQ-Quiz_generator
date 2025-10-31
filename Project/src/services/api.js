import axios from 'axios';
// This path is now corrected to match your file name.
import { auth } from '../firebase/firebase';

// 1. Create the Axios client with a base URL
const apiClient = axios.create({
    // Use your backend's URL. For local development with FastAPI, it's often port 8000.
    baseURL: 'http://localhost:8000',
});

// 2. Use an interceptor to add the token to every request
apiClient.interceptors.request.use(async (config) => {
    // Get the current user from Firebase auth
    const user = auth.currentUser;

    if (user) {
        // Get the Firebase ID token for the user
        const token = await user.getIdToken();
        // Set the Authorization header
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
}, (error) => {
    // Handle request errors
    return Promise.reject(error);
});

export default apiClient;