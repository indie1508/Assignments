import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import HomePage from '../pages/HomePage'
import Shop from '../pages/Shop'
import AboutPage from '../pages/AboutPage'
import MainLayout from '../layout/MainLayout'
import MainProtected from './protected/MainProtected'
import LoginPage from '../pages/LoginPage'
import AuthLayout from '../layout/AuthLayout'
import RegisterPage from '../pages/RegisterPage'
import PublicProtected from './protected/PublicProtected'
const AppRoutes = () => {
  let router=createBrowserRouter([
    {
       path:'/',
       element:<PublicProtected/>,
       children:[
        {
            path:'',
            element:<AuthLayout/>,
            children:[
                {
                    path:'',
                    element:<LoginPage/>
                },
                {
                   path:'register',
                   element:<RegisterPage/>
                }
            ]
        }
    ]
    },
    {
        path:'/main',
        element:<MainProtected/>,
        children:[
            {
                path:'',
                element:<MainLayout/>,
                children:[
                    {
                path:'',
                element:<HomePage/>,
            },
            {
                path:'shop',
                element:<Shop/>
            },
            {
                path:'about',
                element:<AboutPage/>
            }
                ]
            }
            
        ]
    }
  ])
  return (
    <RouterProvider router={router}/>
  )
}

export default AppRoutes