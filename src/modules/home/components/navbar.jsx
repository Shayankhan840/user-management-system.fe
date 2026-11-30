import react from 'react'

import { NavLink, useNavigate } from 'react-router-dom';
// import { logoutUser } from '../../auth/services/auth.services.js';
const navbar = () => {
    const navigate = useNavigate();
    function handldeClick() {
        // logoutUser();
        navigate('/');
    }
    return (
        <div>
            <nav className="flex w-full items-center justify-between gap-4  border border-black">
                <div>
                    <h1 className="text-xl font-bold">User Management System</h1>
                </div>
                <div className="flex  items-center justify-between gap-4 p-5">
                    <div className="flex items center gap-1">
                        {/* <NavLink to='/home'>
                            Home
                        </NavLink> */}
                        <NavLink to='/dashboard'>
                            Dashboard
                        </NavLink>
                    </div>

                    {/* <button onClick={handldeClick}>
                        Logout
                    </button> */}
                </div>
            </nav>
        </div>
    )
}

export default navbar;