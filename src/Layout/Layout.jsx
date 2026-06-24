import React from 'react'
import Navbar from '../Components/Navbar'
import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <div>
        <Navbar/>
        <main className="flex text-5xl">
            {/* content should be display here after cliking on the each link */}
              <Outlet/>
        </main>
    </div>
  )
}

export default Layout