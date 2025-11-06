import React from 'react'
import { NavLink } from 'react-router'


const Navbar = () => {
  return (
    <header>

            <nav className='bg-gray-500 text-white p-4'>
                <ul className='flex justify-center gap-6 font-medium'>
                    <li> <NavLink to="/"  className={({ isActive }) => isActive ? "text-red-500" : "text-white" }>Home </NavLink></li>
                    <li> <NavLink to="/about"  className={({ isActive }) => isActive ? "text-red-500" : "text-white" }>About</NavLink> </li>
                    <li> <NavLink to="/service"  className={({ isActive }) => isActive ? "text-red-500" : "text-white" }>Service</NavLink> </li>
                    <li> <NavLink to="/contact"  className={({ isActive }) => isActive ? "text-red-500" : "text-white" }>Contact</NavLink> </li>
                </ul>
            </nav>
        
    </header>
  )
}

export default Navbar 