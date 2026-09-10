import React from "react";
import { useNavigate } from "react-router";
import { authHooks } from "../hooks/authHooks";

const LoginPage = () => {
    let navigate=useNavigate();
    let {handleSubmit,errors,register,reset,loginForm}=authHooks()
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-96 bg-white p-8 rounded-2xl shadow-lg">

        <h1 className="text-3xl font-bold text-center mb-2">
          Login
        </h1>

        <p className="text-gray-500 text-center mb-6">
          Welcome back! Please login to your account.
        </p>

        <form
          onSubmit={handleSubmit(loginForm)}
          className="flex flex-col gap-4"
        >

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
              placeholder="Enter your password"
              className="w-full h-12 px-4 border-2 border-gray-200 rounded-xl outline-none focus:border-blue-500"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              })}
            />

            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Remember me */}
          <div className="flex justify-between items-center text-sm">

            <label className="flex gap-2 items-center">
              <input
                type="checkbox"
                {...register("rememberMe")}
              />
              Remember me
            </label>

            <button
              type="button"
              className="text-blue-500 hover:underline"
            >
              Forgot Password?
            </button>

          </div>

          {/* Login */}
          <button
            type="submit"
            className="h-12 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700"
          >
            Login
          </button>

        </form>

        <p className="text-center mt-6 text-gray-500">
          Don't have an account?{" "}
          <button 
          onClick={()=>navigate('/register')}
          className="text-blue-600 cursor-pointer font-medium">
            Sign Up
          </button>
        </p>

      </div>
    </div>
  );
};

export default LoginPage