import env from '../../../shared/url.js';
const token = localStorage.getItem("token");

export async function createReq(payload) {
    console.log("Service:create Req");
    const response = await fetch(`${env.BASE_URL}request/create`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
    });

    const data = await response.json();
    console.log(data);
    if (!response.ok) {
        throw new Error(data.error || "Login failed");
    }
    return data;
}

export async function getReq() {
    const response = await fetch(`${env.BASE_URL}request/`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
    });

    const data = await response.json();
    console.log("this is a service data:", data);

    if (!response.ok) {
        throw new Error(data.error || "Login failed");
    }

    return data;
}

export async function getFrnds() {
    const response = await fetch(`${env.BASE_URL}request/frnds`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
    });

    const data = await response.json();
    console.log("this is a service data:", data);

    if (!response.ok) {
        throw new Error(data.error || "failed");
    }

    return data;
}

export async function UpdateReq(payload) {
    const response = await fetch(`${env.BASE_URL}request/update`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "Login failed");
    }

    return data;
}

export async function deleteReq() {
    const response = await fetch(`${env.BASE_URL}request/delete`, {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "Login failed");
    }

    return data;
}


