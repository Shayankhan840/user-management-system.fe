import env from '../../../shared/url.js';

const getBaseUrl = () => {
    const raw = env.Base_URL || 'http://localhost:3000/api';
    return raw.endsWith('/') ? raw.slice(0, -1) : raw;
};

export async function createNote(payload) {
    try {
        const baseUrl = getBaseUrl();
        const isFormData = typeof FormData !== 'undefined' && payload instanceof FormData;
        const response = await fetch(`${baseUrl}/`, {
            method: 'POST',
            headers: isFormData ? {} : {
                'Content-Type': 'application/json',
            },
            body: isFormData ? payload : JSON.stringify(payload),
        });
        return await response.json();
    } catch (error) {
        console.error('Failed to create note:', error);
        return;
    }
}

export async function getNotes(page = 1, limit = 5, search = '') {
    try {
        const baseUrl = getBaseUrl();
        const response = await fetch(`${baseUrl}?page=${page}&limit=${limit}&search=${encodeURIComponent(search)}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });
        return await response.json();
    } catch (error) {
        console.error('Failed to get notes:', error);
        return;
    }
}

export async function deleteNote(id) {
    try {
        const baseUrl = getBaseUrl();
        const response = await fetch(`${baseUrl}/${id}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
        });
        return await response.json();
    } catch (error) {
        console.error('Failed to delete note:', error);
        return;
    }
}

export async function updateNote(id, payload) {
    try {
        const baseUrl = getBaseUrl();
        const isFormData = typeof FormData !== 'undefined' && payload instanceof FormData;
        const response = await fetch(`${baseUrl}/${id}`, {
            method: 'PUT',
            headers: isFormData ? {} : {
                'Content-Type': 'application/json',
            },
            body: isFormData ? payload : JSON.stringify(payload),
        });
        return await response.json();
    } catch (error) {
        console.error('Failed to update note:', error);
        return;
    }
}


