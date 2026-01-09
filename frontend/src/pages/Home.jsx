import React, { useContext } from 'react'
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';
import { CreateContext } from '../context/myContext';

export default function Home() {

    const { isLoggedIn, Role } = useContext(CreateContext);

    return (
        <>
            <Navbar />
            <div className="min-h-screen bg-gray-50">
                <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-10 md:pt-16">
                    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
                        <div>
                            <div className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-semibold text-gray-700 shadow-sm">
                                <span className="h-2 w-2 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600" />
                                A modern MERN blog platform
                            </div>

                            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-gray-900 md:text-6xl">
                                Write, publish, and manage
                                <span className="block bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">posts in one clean dashboard.</span>
                            </h1>

                            <p className="mt-4 max-w-xl text-base leading-7 text-gray-600 md:text-lg">
                                Built on your existing backend: authentication, role-based access (admin/user), and post management—wrapped in a premium, responsive Tailwind UI.
                            </p>

                            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                                {!isLoggedIn ? (
                                    <>
                                        <Link
                                            to="/signup"
                                            className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:opacity-95"
                                        >
                                            Get started
                                        </Link>
                                        <Link
                                            to="/login"
                                            className="inline-flex items-center justify-center rounded-2xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-900 shadow-sm transition-all duration-300 hover:bg-gray-50"
                                        >
                                            Sign in
                                        </Link>
                                    </>
                                ) : (
                                    <>
                                        <Link
                                            to={Role === 'admin' ? '/admin' : '/blogs'}
                                            className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:opacity-95"
                                        >
                                            {Role === 'admin' ? 'Go to Admin Dashboard' : 'Go to Blogs'}
                                        </Link>
                                        {Role === 'user' ? (
                                            <Link
                                                to="/addBlog"
                                                className="inline-flex items-center justify-center rounded-2xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-900 shadow-sm transition-all duration-300 hover:bg-gray-50"
                                            >
                                                Create a post
                                            </Link>
                                        ) : null}
                                    </>
                                )}
                            </div>

                            <div className="mt-10 grid grid-cols-3 gap-4">
                                <div className="rounded-2xl bg-white p-4 shadow-md">
                                    <p className="text-xs font-medium text-gray-500">Auth</p>
                                    <p className="mt-1 text-sm font-semibold text-gray-900">Login & Register</p>
                                </div>
                                <div className="rounded-2xl bg-white p-4 shadow-md">
                                    <p className="text-xs font-medium text-gray-500">RBAC</p>
                                    <p className="mt-1 text-sm font-semibold text-gray-900">Admin / User</p>
                                </div>
                                <div className="rounded-2xl bg-white p-4 shadow-md">
                                    <p className="text-xs font-medium text-gray-500">Content</p>
                                    <p className="mt-1 text-sm font-semibold text-gray-900">Create & Edit</p>
                                </div>
                            </div>
                        </div>

                        <div className="relative">
                            <div className="absolute -inset-4 rounded-[28px] bg-gradient-to-r from-indigo-600/15 to-violet-600/15 blur-2xl" />
                            <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-md">
                                <p className="text-sm font-semibold text-gray-900">What you can do</p>
                                <div className="mt-4 space-y-3">
                                    <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4">
                                        <p className="text-xs font-medium text-gray-500">Users</p>
                                        <p className="mt-1 text-sm font-semibold text-gray-900">Create, edit, delete your posts</p>
                                        <p className="mt-1 text-sm text-gray-600">Search, sort, and paginate through your content.</p>
                                    </div>
                                    <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4">
                                        <p className="text-xs font-medium text-gray-500">Admins</p>
                                        <p className="mt-1 text-sm font-semibold text-gray-900">Manage users and posts</p>
                                        <p className="mt-1 text-sm text-gray-600">Access admin screens based on your role.</p>
                                    </div>
                                    <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4">
                                        <p className="text-xs font-medium text-gray-500">Security</p>
                                        <p className="mt-1 text-sm font-semibold text-gray-900">Auto token refresh</p>
                                        <p className="mt-1 text-sm text-gray-600">Access token in memory, refresh token for session continuity.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </>
    )
}

