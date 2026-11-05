import { customFetch } from '../../../shared/utils/apiClient.js';

export async function createReq(payload) {
    console.log("Service: create Req");
    return await customFetch('request/create', {
        method: 'POST',
        body: JSON.stringify(payload)
    });
}

export async function getReq() {
    return await customFetch('request/', {
        method: 'GET'
    });
}

export async function getFrnds() {
    return await customFetch('request/frnds', {
        method: 'GET'
    });
}

export async function UpdateReq(payload) {
    return await customFetch('request/update', {
        method: 'PATCH',
        body: JSON.stringify(payload)
    });
}

export async function deleteReq() {
    return await customFetch('request/delete', {
        method: 'DELETE'
    });
}

