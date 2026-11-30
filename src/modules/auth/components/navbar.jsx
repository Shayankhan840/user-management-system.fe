import React from 'react'
import { NavLink } from 'react-router-dom';
// import { logoutUser } from '../services/auth.services.js';

const navbar = () => {
    return (
        <header className="">
            <nav className="flex w-full items-center justify-between gap-4 p-5">
                <h1 className="text-xl font-bold">Auth</h1>
                <div className="flex items-center gap-4">
                    <NavLink to="/sign-up" className="border border-black rounded-xl p-1 ">
                        Sign Up
                    </NavLink>
                   
                </div>
            </nav>
        </header>
    )
}

export default navbar;