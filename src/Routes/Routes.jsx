import { createBrowserRouter } from "react-router-dom";
import Layout from "../Layout/Layout";
import Home from "../Pages/Home";
import About from "../Pages/About";
import Education from "../Pages/Education";
import Skills from "../Pages/Skills";
import Portfolio from "../Pages/Portfolio";
import Resume from "../Pages/Resume";
import Contact from "../Pages/Contact";

let myRoutes=createBrowserRouter([
    {
        path:"/",
        element:<Layout/>,
        children:[
            {
                index:true,// path:"/home",
                element:<Home/>
            },
            {
                path:"/about",
                element:<About/>
            },
            {
                path:"/education",
                element:<Education/>
            },
            {
                path:"/skills",
                element:<Skills/>
            },
            {
                path:"/portfolio",
                element:<Portfolio/>
            },
            {
                path:"/resume",
                element:<Resume/>
            },
            {
                path:"/contact",
                element:<Contact/>
            }
            

        ]
    },

])
export default myRoutes