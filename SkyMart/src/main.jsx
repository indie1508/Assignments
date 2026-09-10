import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { MyShopContextProvider } from './context/MyShop.jsx'
import store from './app/store.jsx'
import { Provider } from 'react-redux'
import AppRoutes from './routes/AppRoutes.jsx'
import { ToastContainer } from 'react-toastify'
createRoot(document.getElementById('root')).render(
    <Provider store={store}>
    <MyShopContextProvider>
        <AppRoutes/>
        <ToastContainer/>
    </MyShopContextProvider>
    </Provider>
)
