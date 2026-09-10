import { createContext, useEffect, useState } from "react";
import axios from "axios";
export const MyShop=createContext()
export const MyShopContextProvider=({children})=>{
    const [productsData,setProductsData]=useState([])
    // Cart state is NOT in Context
      const [cart, setCart] = useState([]);
      // Cart drawer state
      const [isCartOpen, setIsCartOpen] = useState(false);
    const getData=async()=>{
        try {
            let res=await axios.get('https://dummyjson.com/products')
            setProductsData(res.data.products)   
        } catch (error) {
            console.log('error',error);
        }
    }
   useEffect(()=>{
    getData()
   },[])
    return <MyShop.Provider value={{productsData,setProductsData,
    cart,setCart,
    isCartOpen,setIsCartOpen}}>
        {children}
    </MyShop.Provider>
}