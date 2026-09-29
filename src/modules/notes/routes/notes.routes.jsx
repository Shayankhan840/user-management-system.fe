import { Outlet, createBrowserRouter } from "react-router-dom"
import Navbar from "../components/navabr"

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
        { index: true, element: <p>Hi</p> },
    ]
}

export default notesRoutes;
