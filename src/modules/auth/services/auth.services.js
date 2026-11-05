import env from '../../../shared/url.js';

import { customFetch } from '../../../shared/utils/apiClient.js';
// Path apne hisaab se check kar lijiyega

export async function signupUser(payload) {

    return await customFetch('users/sign-up', {
        method: 'POST',
        body: JSON.stringify(payload)
    });
}

export async function loginUser(payload) {
    const data = await customFetch('auth/sign-in', {
        method: 'POST',
        body: JSON.stringify(payload)
    });

    console.log('data', data);

    console.log("email", data?.user?.email);

    if (data) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('User', data.user.email); // User ka email save kar liya
    }

    return data;
}

export function logoutUser() {
    localStorage.removeItem('token');
    localStorage.removeItem('User');
}