import { createBrowserRouter, RouterProvider } from "react-router-dom";
import homeRoutes from "../modules/home/routes/home.routes.jsx"
import authRoutes from '../modules/auth/routes/auth.routes.jsx';
import socailRoute from '../modules/socail/routes/socail.route.jsx';

const routes = [homeRoutes, authRoutes, socailRoute];
const router = createBrowserRouter(routes);


const AppRoutes = () => {
    return <RouterProvider router={router} />;
};

export default AppRoutes; 
