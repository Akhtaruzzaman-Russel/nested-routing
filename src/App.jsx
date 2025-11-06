import React from 'react'
import Navbar from './components/Navbar'
import { Outlet } from 'react-router'

const App = () => {
  return (
    <>
      
      <Navbar /> 

      <main className='flex h-screen items-center justify-center'>
        <Outlet />
      </main>
      
      
      </>
  )
}

export default App 