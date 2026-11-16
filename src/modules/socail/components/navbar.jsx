import React from 'react'
import { NavLink, useLocation } from 'react-router-dom';
// import { logoutUser } from '../services/auth.services.js';

const navbar = () => {
    const location = useLocation();
    return (
        <header className="">

            <nav className="flex w-full items-center justify-between gap-4 p-5">
                <h1 className="text-xl font-bold">User Management System</h1>
                <div className="flex items-center gap-4">
                    <NavLink to="/home" className="border border-black rounded-xl p-1 ">
                        Home
                    </NavLink>
                    {location.pathname == '/dashboard/friends' && (<NavLink to="/dashboard/add-friends" className="border border-black rounded-xl p-1 ">
                        Add friends
                    </NavLink>)}
                    <NavLink to="/dashboard/friends" className="border border-black rounded-xl p-1 ">
                        Friends
                    </NavLink>
                </div>
            </nav>
        </header>
    )
}

export default navbar;