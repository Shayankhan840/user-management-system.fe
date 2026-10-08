import React, { useState } from 'react'
import { signupUser } from '../services/auth.services.js';
import { useNavigate } from 'react-router-dom';

const signUp = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });

    const handleSubmit = async (event) => {
        event.preventDefault();
        navigate('/');
        await signupUser(formData);
    };

    return (
        <div className="flex justify-center  pt-5">

            <form onSubmit={handleSubmit} className="w-100 h-70 bg-white flex flex-col gap-1 justify-center  border border-black p-5">
                <h1 className="text-center">Create an account</h1>

                <label htmlFor="name">Name</label>
                <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={(event) => setFormData({ ...formData, name: event.target.value })}
                    required
                    placeholder="Name"
                    className="border border-black"
                />

                <label htmlFor="email">Email</label>
                <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={(event) => setFormData({ ...formData, email: event.target.value })}
                    required
                    placeholder="Email"
                    className="border border-black"
                />

                <label htmlFor="password">Password</label>
                <input
                    id="password"
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={(event) => setFormData({ ...formData, password: event.target.value })}
                    required
                    placeholder="Password"
                    className="border border-black"
                />

                <button type="submit" className="bg-blue-400 text-amber-50 ">Sign up</button>
            </form>
        </div>
    )
}

export default signUp;