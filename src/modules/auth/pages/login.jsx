
import React, { useState } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../services/auth.services.js';

const Login = () => {
    const navigate = useNavigate();

    // Auth0
    const { loginWithRedirect, isLoading: auth0Loading } = useAuth0();

    // Existing form states
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    // Email/password login
    const handleSubmit = async (event) => {
        event.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            const res = await loginUser({ email, password });


            console.log('Login response:', res);

            if (!res  || res.errorStatus === true) {
                throw new Error(
                    res?.message || res?.error || 'Invalid login credentials.'
                );
            }

            // Store your application token if not already handled
            // by your login service.

            navigate('/home');

        } catch (err) {
            console.error('Login error:', err);
            setError(err.message || 'Unable to log in. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    // Google login through Auth0
    const handleGoogleLogin = async () => {
        try {
            await loginWithRedirect({
                authorizationParams: {
                    connection: 'google-oauth2'
                }
            });
        } catch (err) {
            console.error('Google login error:', err);
            setError('Unable to start Google login.');
        }
    };

    return (
        <main>
            <div className="flex justify-center pt-5">

                <form
                    onSubmit={handleSubmit}
                    className="w-80 bg-white flex flex-col gap-3 border border-black p-5"
                >
                    <h1 className="text-center text-xl">Login</h1>

                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        autoComplete="username"
                        value={email}
                        placeholder="Email"
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="border border-black p-1"
                    />

                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        type="password"
                        autoComplete="current-password"
                        value={password}
                        placeholder="Password"
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="border border-black p-1"
                    />

                    {error && (
                        <p role="alert" className="text-red-500">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="bg-blue-500 text-white p-2"
                    >
                        {isLoading ? 'Logging in...' : 'Log in'}
                    </button>

                    <div className="flex items-center gap-2">
                        <hr className="flex-1" />
                        <span className="text-sm">OR</span>
                        <hr className="flex-1" />
                    </div>

                    <button
                        type="button"
                        onClick={handleGoogleLogin}
                        disabled={auth0Loading}
                        className="border border-black p-2"
                    >
                        Continue with Google
                    </button>

                </form>
            </div>
        </main>
    );
};

export default Login;
