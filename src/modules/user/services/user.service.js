
import { customFetch } from '../../../shared/utils/apiClient.js';

export async function getAllUsers() {
    try {
        return await customFetch('users/all', {
            method: 'GET'
        })

    } catch (error) {
        console.error('Failed to delete note:', error);
        return;
    }
}