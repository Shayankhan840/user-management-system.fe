import env from '../url.js';
export async function customFetch(endpoint, options = {}) {
    const token = localStorage.getItem('token');
    const headers = {
        'Content-Type': 'application/json',
        ...options.header
    }
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }
    try {
        const response = await fetch(`${env.BASE_URL}${endpoint}`, {
            ...options,
            headers
        })
        if (response.status === 401) {
            alert('your token has been expired');
            localStorage.removeItem('token');
            window.location.href = '/';
            return null;
        }

        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.message || "Something went wrong!");
        }
    } catch (error) {
        console.error("API Fetch Error:", error);
        throw error;
    }
}