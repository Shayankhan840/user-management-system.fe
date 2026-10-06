import { createBrowserRouter, RouterProvider } from "react-router-dom";
import notesRoutes from "../modules/notes/routes/notes.routes"


const routes = [notesRoutes];
const router = createBrowserRouter(routes);


const AppRoutes = () => {
    return <RouterProvider router={router} />;
};

export default AppRoutes; 
