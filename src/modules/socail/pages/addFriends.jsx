import React from 'react'
import { useState, useEffect } from 'react';

const addFriends = () => {
    const [first, setFirst] = useState(second)
    return (
        <main className="p-5 max-w-3xl mx-auto flex flex-col gap-8">
            <h1 className="text-2xl font-bold text-center">Requests</h1>
            <section className="flex flex-col gap-4">
                {requests.length === 0 ? (
                    <p>No Request found.</p>
                ) : (
                    requests.map((req) => (
                        <div key={req.id} className="border border-black  p-4 bg-white">
                            <h3 className="font-bold text-lg">{req.sender}</h3>
                            <p className="mb-3">{ }</p>
                            <div className="flex  gap-1">
                                <button
                                    onClick={() => updateReqStatus(email, "accept")}
                                    className="bg-yellow-400 px-3 py-1 text-sm border border-black"
                                >
                                    Send
                                </button>

                            </div>
                        </div>
                    ))
                )}
            </section>

        </main>
    )
}

export default addFriends