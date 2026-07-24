import { createBrowserRouter } from "react-router-dom";
import PublicLayout from "../layouts/PublicLayout";
import Home from "../../features/Home/pages/Home";
import AboutUs from "../../features/AboutUs/pages/AboutUS";
import Services from "../../features/Services/pages/Services";
import Contact from "../../features/Contact/pages/Contact";
import Reseller from "../../features/Reseller/pages/Reseller";


export const router = createBrowserRouter([
{
    path: "/",
    element: <PublicLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "about",
        element: <AboutUs/>
      },
      {
        path: "services",
        element: <Services/>
      },
      {
        path: "reseller",
        element: <Reseller/>
      },
      {
        path: "contact",
        element: <Contact/>
      }
    
    ],
  },
  
]);
