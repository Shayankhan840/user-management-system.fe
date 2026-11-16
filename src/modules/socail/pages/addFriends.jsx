import React from 'react'
import { getAllUsers as get } from '../../user/services/user.service.js';
import { createReq as create } from '../services/request.service.js';
import { useState, useEffect } from 'react';

const addFriends = () => {
    const [users, setUsers] = useState([])
    const fetchMyRequests = async () => {
        const res = await get();
        console.log("this is response from fe:", res);
        console.log('this is res.user', res.users);
        setUsers(res.user);

        setUsers(res.users || []);
    };
    const handleSendReq = (email) => {
        const isSuccess = create({ email: email })
        if (isSuccess) {
            setUsers(prevUsers => prevUsers.filter(user => user.email !== email));
        }
    }
    useEffect(() => {
        fetchMyRequests();
    }, []);

    return (
        <main className="p-5 max-w-3xl mx-auto flex flex-col gap-8">
            <h1 className="text-2xl font-bold text-center">Users</h1>
            <section className="flex flex-col gap-4">
                {users.length === 0 ? (
                    <p>No users found.</p>
                ) : (
                    users.map((user) => (
                        <div key={user.id ?? user.email} className="flex items-center justify-between border border-black p-4 bg-white">
                            <p>{user.email}</p>
                            <button onClick={() => handleSendReq(user.email)} className="bg-amber-300 p-2 rounded-2xl">
                                Send request
                            </button>
                        </div>
                    ))
                )}
            </section>
        </main >
    )
}

export default addFriends;