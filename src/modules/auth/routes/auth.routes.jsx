import { Outlet } from "react-router-dom"
import Navbar from "../components/navabr"

import Login from '../pages/login.jsx';
import SignUp from '../pages/sign-up.jsx';

const BaseLayout = () => {
    return <>
        <Navbar />
        <Outlet />
    </>
}

const notesRoutes = {
    path: '/',
    element: <BaseLayout />,
    children: [
        {
            path: '/login',
            element: <Login />
        },
        {
            path: '/sign-up',
            element: <SignUp />
        }
    ]
}

export default notesRoutes;
