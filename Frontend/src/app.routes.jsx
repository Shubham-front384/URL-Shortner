import { createBrowserRouter } from "react-router";
import Home from "../src/features/auth/pages/Home";

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
  }
]);
