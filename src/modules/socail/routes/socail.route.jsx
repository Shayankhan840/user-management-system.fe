import { Outlet } from "react-router-dom"
import Navbar from "../components/navbar.jsx"
import RequestPage from "../pages/request.jsx";
// import ProtectedRoute from '../../../routes/protected.routes.jsx';
// import request from './../pages/request';
import FriendsPage from '../pages/friends.jsx';

import AddFriends from './../pages/addFriends';

const BaseLayout = () => {

    return <>
        <Navbar />
        <Outlet />
    </>
}

const socailRoute = {
    path: '/dashboard',
    element: <BaseLayout />,
    children: [
        {
            index: true,
            element: <RequestPage />
        },
        {
            path: '/dashboard/friends',
            element: <FriendsPage />
        },
        {
            path: '/dashboard/add-friends',
            element: <AddFriends />
        }

    ]
    // <ProtectedRoute>
    // </ProtectedRoute>

}

export default socailRoute;