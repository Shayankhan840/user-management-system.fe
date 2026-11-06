import React from 'react'
import { useEffect, useState } from 'react';
import { getReq, UpdateReq } from '../services/request.service.js';

const Request = () => {
    const [requests, setRequests] = useState([]);
    // const [status, setStatus] = useState("");
    // const [email, setEmail] = useState("");
    const fetchMyRequests = async () => {
        const res = await getReq();
        // console.log("this is response of requese:", res)
        console.log("this is response from fe:", res);
        setRequests(res.data || []);
        // setEmail(res.email);
    };

    const updateReqStatus = async (email, status) => {
        const payload = {
            email,
            status
        }
        
        try {
            const res = await UpdateReq(payload);

            if (res?.success === false) {
                throw new Error(res?.message || "Failed to update request status.");
            }

            await fetchMyRequests();
        } catch (error) {
            console.error("Failed to update request status:", error);
            alert(error.message || "Failed to update request status.");
        }
    };

    useEffect(() => {
        fetchMyRequests();
    }, [])



    return (

        <main className="p-5 max-w-3xl mx-auto flex flex-col gap-8">
            <h1 className="text-2xl font-bold text-center">Requests</h1>
            <section className="flex flex-col gap-4">
                {requests.length === 0 ? (
                    <p>No Request found.</p>
                ) : (
                    requests.map((req) => (
                        <div key={req.id} className="border border-black  p-4 bg-white">
                            <h3 className="font-bold text-lg">{req.email}</h3>
                            <p className="mb-3">{ }</p>
                            <div className="flex  gap-1">
                                <button
                                    onClick={() => updateReqStatus(req.email, "accept")}
                                    className="bg-yellow-400 px-3 py-1 text-sm border border-black"
                                >
                                    accept
                                </button>
                                <button
                                    onClick={() => updateReqStatus(req.email, "reject")}
                                    className="bg-yellow-400 px-3 py-1 text-sm border border-black"
                                >
                                    reject
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </section>

        </main>
    )

}

export default Request;