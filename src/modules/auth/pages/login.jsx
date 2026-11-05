import React, { useState } from 'react'
import { loginUser } from '../services/auth.services.js';
import { useNavigate } from 'react-router-dom';
const Login = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const payload = {
        email,
        password
    }

    const handleSubmit = async (event) => {
        event.preventDefault();
        setIsLoading(true);

        try {
            const res = await loginUser(payload);
            console.log("login res:", res)
            if (!res || !res.token || res.errorStatus === true) {
                throw new Error(res.message || res.error || "Invalid login credentials.");
            }
            navigate('/home');


        } catch (err) {
            console.log("error from the login page", err);
            setError(err.message || err.details.message || 'Unable to log in. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };
    // const handleOnClick = () => {
    //     if (!password || !email) {

    //     }
    //     navigate('/home');
    // };


    return (
        <main>
            <div className="flex justify-center pt-5">

                <form onSubmit={handleSubmit} className="w-80 h-70 bg-white flex flex-col gap-2 border border-black p-5 ">
                    <h1 className="text-center">Login</h1>


                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="username"
                        value={email}
                        placeholder="email"
                        onChange={(event) => setEmail(event.target.value)}
                        required
                        className="border border-black"
                    />
                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        name="password"
                        type="password"
                        autoComplete="current-password"
                        value={password}
                        placeholder="password"
                        onChange={(event) => setPassword(event.target.value)}
                        required
                        className="border border-black"
                    />

                    {error && <p role="alert">{error}</p>}
                    <button type="submit" disabled={isLoading} className="bg-blue-400 text-amber-50 ">
                        {isLoading ? 'Logging in...' : 'Log in'}
                    </button>
                </form>
            </div>
        </main>
    )
}

export default Login;