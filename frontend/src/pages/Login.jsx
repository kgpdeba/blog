import React, { useContext, useState } from 'react'
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom'
import { loginUser } from '../validation/userValidation';
import { yupResolver } from '@hookform/resolvers/yup';
import { toast } from 'react-toastify';
import axios from 'axios';
import { CreateContext } from '../context/myContext';
import { IoMdEye } from "react-icons/io";
import { IoMdEyeOff } from "react-icons/io";

export default function Login() {

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(loginUser),
    });
    const navigate = useNavigate();
    const { setAccessToken, setRefreshToken, setUser, setEmail, LoggedIn, setRole, setAdminId } = useContext(CreateContext);
    const [seePassword, seeSetPassword] = useState(false)

    const handleSignin = async (data) => {
        try {
            const apiBaseUrl = import.meta.env.VITE_API_URL || "http://localhost:3000";
            const res = await axios.post(`${apiBaseUrl}/login`, data, {
                headers: { 'Content-type': 'application/json' },
            })

            if (res.data.success) {
                const { accessToken, refreshToken, userName, email, role, uid } = res.data;
                console.log("my id", uid);
                setAdminId(uid);
                localStorage.setItem("refreshToken", refreshToken);
                localStorage.setItem("accessToken", accessToken);
                localStorage.setItem("userName", userName);
                localStorage.setItem("email", email);
                localStorage.setItem("role", role)
                setAccessToken(accessToken);
                setRefreshToken(refreshToken);
                setUser(userName);
                setEmail(email);
                setRole(role);
                LoggedIn();
                toast.success("Login Successful");
                navigate("/blogs")
            }
        }
        catch (error) {
            if (error.status === 429) {
                toast.error("Too many Request, Try Later")
            }
            else {
                toast.error(error.response.data.message);
            }
        }
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="mx-auto flex min-h-screen w-full max-w-6xl items-center justify-center px-4 py-12">
                <div className="w-full max-w-md">
                    <div className="mb-6 text-center">
                        <Link to="/" className="inline-flex items-center justify-center">
                            <span className="text-lg font-semibold tracking-tight text-gray-900">BlogApp</span>
                        </Link>
                        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-gray-900">Welcome back</h1>
                        <p className="mt-1 text-sm text-gray-600">Sign in to continue to your dashboard.</p>
                    </div>

                    <div className="relative">
                        <div className="absolute -inset-4 rounded-[28px] bg-gradient-to-r from-indigo-600/10 to-violet-600/10 blur-2xl" />
                        <div className="relative rounded-2xl border border-gray-200 bg-white p-6 shadow-md">
                            <form onSubmit={handleSubmit(handleSignin)} className="space-y-4">
                                <div>
                                    <label htmlFor="email" className="block text-xs font-medium text-gray-600">Email</label>
                                    <input
                                        id="email"
                                        type="email"
                                        placeholder="you@company.com"
                                        {...register('email')}
                                        className={`mt-1 block w-full rounded-xl border bg-white px-3 py-2 text-sm text-gray-900 shadow-sm outline-none transition-all duration-300 placeholder:text-gray-400 focus:ring-2 ${errors.email ? 'border-red-300 focus:border-red-500 focus:ring-red-500/20' : 'border-gray-200 focus:border-indigo-600 focus:ring-indigo-600/20'}`}
                                    />
                                    <p className="mt-1 min-h-[16px] text-xs font-semibold text-red-600">{errors.email?.message || ""}</p>
                                </div>

                                <div>
                                    <label htmlFor="password" className="block text-xs font-medium text-gray-600">Password</label>
                                    <div className="relative mt-1">
                                        <input
                                            id="password"
                                            placeholder="••••••••"
                                            {...register('password')}
                                            className={`block w-full rounded-xl border bg-white px-3 py-2 pr-10 text-sm text-gray-900 shadow-sm outline-none transition-all duration-300 placeholder:text-gray-400 focus:ring-2 ${errors.password ? 'border-red-300 focus:border-red-500 focus:ring-red-500/20' : 'border-gray-200 focus:border-indigo-600 focus:ring-indigo-600/20'}`}
                                            type={seePassword ? "text" : "password"}
                                        />
                                        <button
                                            type="button"
                                            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-gray-500 transition-all duration-300 hover:bg-gray-50 hover:text-gray-900"
                                            onClick={() => seeSetPassword((v) => !v)}
                                            aria-label={seePassword ? "Hide password" : "Show password"}
                                        >
                                            {seePassword ? <IoMdEye size={20} /> : <IoMdEyeOff size={20} />}
                                        </button>
                                    </div>
                                    <p className="mt-1 min-h-[16px] text-xs font-semibold text-red-600">{errors.password?.message || ""}</p>
                                </div>

                                <button
                                    className="w-full rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:opacity-95"
                                    type="submit"
                                >
                                    Sign in
                                </button>

                                <div className="text-center">
                                    <p className="text-sm text-gray-600">
                                        Don&apos;t have an account?
                                        <Link to="/signup" className="ml-1 font-semibold text-indigo-600 hover:text-indigo-700">Sign up</Link>
                                    </p>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

