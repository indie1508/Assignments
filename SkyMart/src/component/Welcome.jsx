import React from 'react'

const Welcome = () => {
  return (
    <div className='h-120 w-350 rounded-3xl bg-black p-2 hover:border border-amber-100'> 
        <div className='flex h-full w-full bg-[#111111] rounded-3xl p-4 gap-4'>
          <div className='h-[85%] w-1/2 bg-[#111111] rounded-3xl flex flex-col p-4 justify-start mt-6 gap-8'>
             <h1 className='text-3xl text-white'>GOOD AFTERNOON👋</h1>
             <h1 className='text-3xl text-white'>Welcome back,<br/><span className='text-[#C8F401]'>Swatantra</span></h1>
             <h2 className='text-2xl text-white'>
                Discover today's picks — hand-curated products across <br/> electronics, fashion, and more.
             </h2>
             <div className='flex w-1/2 gap-4'>
                    <button className='h-15 w-1/2 bg-black text-white hover:bg-green-600 rounded-2xl '>Shop Now-&gt;</button>
                    <button className='h-15 w-1/2 bg-black text-white hover:bg-green-600 rounded-2xl '>View All Product</button>
             </div>
          </div>
          <div className='h-full w-1/2 bg-[#111111] rounded-3xl flex flex-col  justify-end items-end p-2 '>
                  <div className='h-[30%] w-[30%]
                  hover:border border-green-200
                  text-white mb-10 rounded-2xl flex flex-col justify-center items-center p-2 ' >
                        <h1 className='text-2xl'>20<sup>+</sup><br/></h1>
                        <h1 className='text-2xl'>Product Avaliable</h1>
                  </div>
                   <div className='h-[30%] w-[30%]
                   hover:border border-green-200 text-white mb-10 rounded-2xl flex flex-col justify-center items-center p-2'>
                        <h1 className='text-2xl'>Free</h1>
                        <h1 className='text-xl'>Delivery on 💵999</h1>
                  </div>
          </div>
        </div>
    </div>
  )
}

export default Welcome