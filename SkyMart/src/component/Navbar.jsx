import React, { useContext } from 'react'
import { ShoppingCart,LogOut } from "lucide-react";
import { useNavigate } from 'react-router';
import { NavLink } from 'react-router';
import { authHooks } from '../hooks/authHooks';
import { MyShop } from '../context/MyShop';
const Navbar = () => {
    let navigate=useNavigate();
    let {logout}=authHooks();
    let {isCartOpen, setIsCartOpen}=useContext(MyShop);
  return (
    <div className='flex w-full h-full justify-between bg-b items-center px-4'>
        <div className=' w-full h-full grid grid-cols-3 gap-2'>
            <div className=' h-full  flex items-center justify-center text-3xl'>
                <h1 className='text-white '>Sky<span className='text-green-900'>Mart</span></h1>
            </div>
            <div className=' flex text-white items-center justify-center gap-4'>
                <NavLink 
                to={'/main'}
                className='text-2xl hover:text-green-700'>                   
                    Home
                </NavLink>
                <NavLink 
                to={'/main/shop'}              
                className='text-2xl hover:text-green-700'>
                    Shop
                </NavLink>
                <NavLink  
                    to={'/main/about'}          
                     className='text-2xl hover:text-green-700'>
                    About
                </NavLink>
            </div>
            <div className=' flex gap-2 items-center px-2'>
                <div className='w-70 h-20 text-white text-2xl rounded-2xl flex justify-center items-center ml-4'>
                     <h3>Profile Name</h3>
                </div>
                <button className='w-30 h-20 rounded-2xl flex justify-center items-center bg-white '>
                   <ShoppingCart 
                   onClick={()=>{
                       setIsCartOpen(true)
                   }}
                   />
                </button>
                <div className='w-30 h-20 rounded-2xl bg-white flex justify-center items-center'>
                  <button onClick={()=>{
                     logout();
                      navigate('/');
                  }}>
                    <LogOut/>
                  </button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Navbar