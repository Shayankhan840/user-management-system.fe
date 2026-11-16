import { customFetch } from '../../../shared/utils/apiClient.js';

export async function createNote(payload) {
    try {

        return await customFetch('notes/', {
            method: 'POST',
            body: JSON.stringify(payload),
        });
    } catch (error) {
        console.error('Failed to create note:', error);
        return;
    }
}

export async function sharedNote(payload) {
    try {
        return await customFetch('shared/create', {
            method: 'POST',
            body: JSON.stringify(payload),
        });
    } catch (error) {
        console.error("failed to share notes")
    }
}

export async function getNotes(page = 1, limit = 5, search = '') {
    try {
        // 401 check aur token nikalne ka logic ab apiClient mein chala gaya hai
        return await customFetch(`notes/?page=${page}&limit=${limit}&search=${search}`, {
            method: 'GET',
        });
    } catch (error) {
        console.error('Failed to get notes:', error);
        return;
    }
}

export async function deleteNote(id) {
    try {
        return await customFetch(`notes/${id}`, {
            method: 'DELETE',
        });
    } catch (error) {
        console.error('Failed to delete note:', error);
        return;
    }
}

export async function updateNote(id, payload) {
    console.log("Service: update notes");
    try {
        return await customFetch(`notes/${id}`, {
            method: 'PATCH',
            body: JSON.stringify(payload),
        });
    } catch (error) {
        console.error('Failed to update note:', error);
        return;
    }
}