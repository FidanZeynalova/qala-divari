import UserLayout from "../layouts/UserLayout";
import Home from "../pages/User/Home";
import About from "../pages/User/About";

const ROUTES = [
  // User routes
  {
    path: "/",
    element: <UserLayout />,

    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/about",
        element: <About />,
      },
    ],
  },
];

export default ROUTES;
