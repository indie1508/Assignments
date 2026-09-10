import { createSlice } from "@reduxjs/toolkit";
export const cartSlice=createSlice({
    name:'cartDetails',
    initialState:{
        details:null
    },
    reducers:{
        addToCart:(state,action)=>{
            state.details=action.payload
        },
        removeToCart:(state,action)=>{
            state.details=null
        }
    }
})

export const {addToCart,removeToCart}=cartSlice.actions
export default cartSlice.reducer