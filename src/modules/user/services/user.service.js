import env from '../../../shared/url';
const token = localStorage.getItem("token");
export async function getAllUsers() {
    const response = await fetch(`${env.BASE_URL}users/all`, {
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