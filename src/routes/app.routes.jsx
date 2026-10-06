import { createBrowserRouter, RouterProvider } from "react-router-dom";
import notesRoutes from "../modules/notes/routes/notes.routes.jsx"
import authRoutes from '../modules/auth/routes/auth.routes.jsx';


const routes = [notesRoutes, authRoutes];
const router = createBrowserRouter(routes);


const AppRoutes = () => {
    return <RouterProvider router={router} />;
};

export default AppRoutes; 
