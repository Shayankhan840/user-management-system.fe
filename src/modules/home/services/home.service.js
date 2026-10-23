import env from '../../../shared/url.js';

const token = localStorage.getItem("token");
console.log("howe ka token:", token);

export async function createNote(payload) {
    try {
        const response = await fetch(`${env.BASE_URL}notes/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(payload),
        });

        return await response.json();
    } catch (error) {
        console.error('Failed to create note:', error);
        return;
    }
}

export async function getNotes(page = 1, limit = 5, search = '') {
    try {
        const response = await fetch(`${env.BASE_URL}notes/?page=${page}&limit=${limit}&search=${search}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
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

        const response = await fetch(`${env.BASE_URL}notes/${id}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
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

        const response = await fetch(`${env.BASE_URL}notes/${id}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(payload),
        });
        return await response.json();
    } catch (error) {
        console.error('Failed to update note:', error);
        return;
    }
}


