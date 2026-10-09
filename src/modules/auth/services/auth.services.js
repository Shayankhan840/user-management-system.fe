import env from '../../../shared/url.js';

export async function signupUser(payload) {
    const response = await fetch(`${env.BASE_URL}users/sign-up`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "Signup failed");
    }
    return data;
}

export async function loginUser(payload) {
    const response = await fetch(`${env.BASE_URL}auth/sign-in`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });

    const data = await response.json();
    console.log(data.user.email);
    if (!response.ok) {
        throw new Error(data.error || "Login failed");
    }

    if (data) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('User', data.user.email);

    }

    return data;
}

export function logoutUser() {
    localStorage.removeItem('token');
    localStorage.removeItem('User');
}