import React from 'react'
import Navbar from '../component/Navbar'
import { Outlet } from 'react-router'
import CartDrawer from '../component/CartDrawer'

const MainLayout = () => {
  return (
    
    <div className=''>
         <div className='h-24 w-full bg-black flex justify-between items-center'>
       <Navbar/>
     </div>
        <Outlet/>
        <CartDrawer/>
    </div>
  )
}

export default MainLayout