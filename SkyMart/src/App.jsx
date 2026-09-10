import React, { useContext } from 'react'
import { MyShop } from './context/MyShop'
import ProductCart from './component/ProductCart';
import Navbar from './component/Navbar';
import Welcome from './component/Welcome';
import ProductHistory from './component/ProductHistory';
import { Box } from 'lucide-react';
import StatsCards from './component/StatsCard';
import CategorySection from './component/CategorySection';
const App = () => {
  let {electronicData,setElectronicData}=useContext(MyShop)
  console.log(electronicData);
  return (
    <div className='flex gap-4 flex-col'>
     <div className='h-24 w-full bg-black flex justify-between items-center'>
       <Navbar/>
     </div>
     <div className='h-130  w-full bg-blue-900 flex justify-center items-center '>
        <Welcome/>
     </div>
     <div className='h-70 w-full flex bg-orange-900 items-center justify-evenly p-4'>
        <StatsCards/>
     </div>
     <div>
      <CategorySection/>
     </div>
    </div>
  )
}

export default App