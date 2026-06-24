import React from 'react'
// import { RouterProvider } from 'react-router-dom'
// import myRoutes from './Routes/Routes'

// const App = () => {
//   return (
//     <>
//     <RouterProvider router={myRoutes}/>
//     </>
//   )
// }

// export default App
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Education from "./Pages/Education";
import Skills from "./Pages/Skills";
import Portfolio from "./Pages/Portfolio";
import Resume from "./Pages/Resume";
import Contact from "./Pages/Contact";

const App = () => {
  return (
    <div className="bg-black text-white">
      <Navbar />
      <Home />
      <About />
      <Education />
      <Skills />
      <Portfolio />
      <Resume />
      <Contact />
    </div>
  );
};

export default App;