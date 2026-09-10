import React from "react";
import { useNavigate } from "react-router";
import { authHooks } from "../hooks/authHooks";
const RegisterPage = () => {
  let navigate=useNavigate()
  let {handleSubmit,errors,register,reset,loginForm,registerForm}=authHooks()
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-96 bg-white p-8 rounded-2xl shadow-lg">

        <h1 className="text-3xl font-bold text-center mb-2">
          Create Account
        </h1>

        <p className="text-gray-500 text-center mb-6">
          Create your account to get started.
        </p>

        <form
          onSubmit={handleSubmit(registerForm)}
          className="flex flex-col gap-4"
        >

          {/* Name */}
          <div>
            <label className="block mb-2 font-medium">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your name"
              className="w-full h-12 px-4 border-2 border-gray-200 rounded-xl outline-none focus:border-blue-500"
              {...register("name", {
                required: "Name is required",
              })}
            />

            {errors.name && (
              <p className="text-red-500 text-sm mt-1">
                {errors.name.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block mb-2 font-medium">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full h-12 px-4 border-2 border-gray-200 rounded-xl outline-none focus:border-blue-500"
              {...register("email", {
                required: "Email is required",
              })}
            />

            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block mb-2 font-medium">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter password"
              className="w-full h-12 px-4 border-2 border-gray-200 rounded-xl outline-none focus:border-blue-500"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
                maxLength:{
                  value:6,
                  message:"Password must be at most 6 characters"
                }
              })}
            />

            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block mb-2 font-medium">
              Confirm Password
            </label>

            <input
              type="password"
              placeholder="Confirm your password"
              className="w-full h-12 px-4 border-2 border-gray-200 rounded-xl outline-none focus:border-blue-500"
              {...register("confirmPassword", {
                required: "Please confirm your password",
              })}
            />

            {errors.confirmPassword && (
              <p className="text-red-500 text-sm mt-1">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          {/* Register Button */}
          <button
            type="submit"
            className="h-12 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700"
          >
            Register
          </button>

        </form>

        <p className="text-center mt-6 text-gray-500">
          Already have an account?{" "}
          <button 
          onClick={()=>navigate('/')}
          className="text-blue-600 cursor-pointer font-medium">
            Login
          </button>
        </p>

      </div>
    </div>
  );
};

export default RegisterPage;
