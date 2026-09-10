import React, { useContext } from 'react'
import { MyShop } from '../context/MyShop';
import Welcome from '../component/Welcome';
import Navbar from '../component/Navbar';
import StatsCards from '../component/StatsCard';
import CategorySection from '../component/CategorySection';
const HomePage = () => {
  let {productsData,setProductsData}=useContext(MyShop)
  console.log(productsData);
  return (
    <div className='flex gap-4 flex-col bg-[#0D0D0D]'>
     <div className='h-130  w-full bg-[#111111] flex justify-center items-center '>
        <Welcome/>
     </div>
     <div className='h-70 w-full flex bg-[#111111] items-center justify-evenly p-4'>
        <StatsCards/>
     </div>
     <div>
      <CategorySection/>
     </div>
    </div>
  )
}

export default HomePage