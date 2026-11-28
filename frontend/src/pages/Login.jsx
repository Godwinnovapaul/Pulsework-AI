import React from "react";

function Login() {
  return (
    <div className="w-full max-w-sm rounded-xl border border-gray-200 bg-white p-6 shadow-sm text-sm">
      <div className="flex justify-between items-start mb-1">
        <h2 className="text-base font-bold text-gray-900">Login to your account</h2>
        <a href="#signup" className="text-xs font-medium text-gray-700 hover:underline">
          Sign Up
        </a>
      </div>
      <p className="text-xs text-gray-500 mb-6">
        Enter your email below to login to your account
      </p>

      <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-gray-800">Email</label>
          <input
            type="email"
            placeholder="m@example.com"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-black placeholder-gray-400"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex justify-between items-center">
            <label className="text-xs font-semibold text-gray-800">Password</label>
            <a href="#forgot" className="text-xs text-gray-600 hover:underline">
              Forgot your password?
            </a>
          </div>
          <input
            type="password"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-black"
          />
        </div>

        <div className="flex flex-col gap-2 mt-2">
          <button
            type="submit"
            className="w-full rounded-md bg-[#18181b] hover:bg-black text-white py-2 text-sm font-medium transition cursor-pointer"
          >
            Login
          </button>
          <button
            type="button"
            className="w-full rounded-md border border-gray-300 bg-white text-black py-2 text-sm font-medium hover:bg-gray-50 transition cursor-pointer"
          >
            Login with Google
          </button>
        </div>
      </form>
    </div>
  );
}

export { Login };
export default Login;
