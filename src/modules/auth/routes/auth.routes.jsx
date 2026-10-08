import { Outlet } from "react-router-dom"
import Navbar from "../components/navbar"

import Login from '../pages/login';
import SignUp from '../pages/sign-up.jsx';

const BaseLayout = () => {
    return <>
        <Navbar />
        <Outlet />
    </>
}

const authRoutes = {
    path: '/',
    element: <BaseLayout />,
    children: [
        {
            path: '/',
            element: <Login />
        },
        {
            path: '/sign-up',
            element: <SignUp />
        }
    ]
}

export default authRoutes;
