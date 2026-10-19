// import env from '../../../shared/url';
// export async function getFrnds() {
//     const response = await fetch(`${env.BASE_URL}request/frnds`, {
//         method: 'GET',
//         headers: {
//             'Content-Type': 'application/json',
//             'Authorization': `Bearer ${token}`
//         },
//     });

//     const data = await response.json();
//     console.log("this is a service data:", data);

//     if (!response.ok) {
//         throw new Error(data.error || "failed");
//     }

//     return data;
// // }