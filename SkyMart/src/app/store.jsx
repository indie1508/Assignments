import { configureStore } from '@reduxjs/toolkit'
import cartReducer from '../feature/cartSlice'
import authReducer from '../feature/authSlice'
export default configureStore({
  reducer: {
       details:cartReducer,
       auth:authReducer
  },
})