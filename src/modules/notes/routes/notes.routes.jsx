import { Outlet, createBrowserRouter } from "react-router-dom"
import Navbar from "../components/navabr.jsx"
import NotesPage from "../page/notes.jsx";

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
            path: '/notes',
            element: <NotesPage />
        }
    ]
}

export default notesRoutes;
