import { Outlet } from "react-router-dom"
import Navbar from "../components/navbar.jsx"
import HomePage from "../page/home.jsx";
// import ProtectedRoute from '../../../routes/protected.routes.jsx';

const BaseLayout = () => {

    return <>
        <Navbar />
        <Outlet />
    </>
}

const notesRoutes = {
    path: '/home',
    element: <BaseLayout />,
    children: [
        {
            index: true,
            element: (
                // <ProtectedRoute>
                    <HomePage />
                // </ProtectedRoute>
            )
        }
    ]
}

export default notesRoutes;
