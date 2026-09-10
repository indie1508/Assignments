import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { addUser, removeUser } from '../feature/authSlice';
import { useNavigate } from 'react-router';
export const authHooks = () => {
    let dispatch=useDispatch();
    let navigate=useNavigate()
    let {
        register,
        handleSubmit,
        reset,
        formState:{errors}
    }=useForm()
    const[registeredUser,setRegisteredUser]=useState(JSON.parse(localStorage.getItem('regsiteredUsers'))||[]);
    const registerForm=(data)=>{
        let arr=[...registeredUser,data];
        console.log(data.confirmPassword);
        if(data.confirmPassword===data.password){
           setRegisteredUser(arr);
        localStorage.setItem('regsiteredUsers',JSON.stringify(arr));
        toast.success('user registered');
        dispatch(addUser(data))
        reset();
         navigate('/main');
        }else{
            toast.error('password does not match');
        }
        
    }
   const loginForm=(data)=>{
        let user=registeredUser.find((val)=>{
            return val.email===data.email
            && 
            val.password ===data.password
        })
        if(!user){
            toast.error('login failed')
            return;
        }
        console.log(user);
        
      dispatch(addUser(user));
      localStorage.setItem('loginUser',JSON.stringify(user));
      toast.success('user logged in')
      reset();
      navigate('/main');
}
 const logout=()=>{
    let user=localStorage.getItem('loginUser');
    dispatch(removeUser(user));
 }
  return {
     handleSubmit,
     errors,
     register,
     reset,
     loginForm,
     registerForm,
     logout
  }
}

