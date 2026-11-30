import React, { useState } from 'react';
import { signupUser } from '../services/auth.services.js';
import { useNavigate } from 'react-router-dom';

const SignUp = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });

    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            const res = await signupUser(formData);
               
            if (!res || res.success === false) {
                throw new Error(res.message || res.error || "Signup failed.");
            }


            alert("Account created successfully! Please login.");
            navigate('/');

        } catch (err) {
            console.log("Caught Error:", err.message);
            setError(err.message || 'Unable to sign up. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex justify-center pt-5">
            <form onSubmit={handleSubmit} className="w-100 h-90 bg-white flex flex-col gap-1 justify-center border border-black p-5">
                <h1 className="text-center">Create an account</h1>

                {/* 🌟 ERROR MESSAGE YAHAN PRINT HOGA 🌟 */}
                {error && <p className="text-red-500 text-sm text-center font-bold bg-red-100 p-2 rounded">{error}</p>}

                <label htmlFor="name">Name</label>
                <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={(event) => setFormData({ ...formData, name: event.target.value })}
                    required
                    placeholder="Name"
                    className="border border-black p-1"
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
                    className="border border-black p-1"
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
                    className="border border-black p-1"
                />

                <button
                    type="submit"
                    disabled={isLoading}
                    className={`mt-3 p-2 text-amber-50 ${isLoading ? 'bg-gray-400' : 'bg-blue-400 hover:bg-blue-500'}`}
                >
                    {isLoading ? 'Signing up...' : 'Sign up'}
                </button>
            </form>
        </div>
    );
}

export default SignUp;