import { createBrowserRouter } from "react-router-dom";

import notesRoutes from "../modules/notes/routes/notes.routes"

const routes = [
    notesRoutes,
]

export default createBrowserRouter(routes)