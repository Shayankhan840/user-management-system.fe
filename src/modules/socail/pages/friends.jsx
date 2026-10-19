import React, { useEffect, useState } from 'react'
import { getFrnds } from '../services/request.service.js';

const friends = () => {
    const [frnds, setFrnds] = useState([])
    const fetchMyRequests = async () => {
        const res = await getFrnds();
        console.log("this is response from fe:", res);
        setFrnds(res.data || []);
    };
    useEffect(() => {
        fetchMyRequests();
    }, []);


    return (
        <main className="p-5 max-w-3xl mx-auto flex flex-col gap-8">
            <h1 className="text-2xl font-bold text-center">Friends</h1>
            <section className="flex flex-col gap-4">
                {frnds.length === 0 ? (
                    <p>No Request found.</p>
                ) : (
                    frnds.map((req) => (
                        <div key={req.id} className="border border-black  p-4 bg-white">
                            <h3 className="font-bold text-lg">{req.sender}</h3>
                            <p className="mb-3"></p> 
                        </div>
                    ))
                )}
            </section>

        </main>
    )
}

export default friends