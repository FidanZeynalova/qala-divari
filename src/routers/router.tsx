import UserLayout from "../layouts/UserLayout";
import Home from "../pages/User/Home";
import About from "../pages/User/About";
import Locations from "../pages/User/Locations";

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
      {
        path: "/locations",
        element: <Locations />,
      }
    ],
  },
];

export default ROUTES;
