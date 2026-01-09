import React, { useContext, useEffect, useState } from 'react'
import { CreateContext } from '../context/myContext';
import Navbar from '../components/Navbar';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import axiosInstance from '../utils/axiosInstance';
import userProfile from '../assets/userProfile.png'
import BaseModal from '../components/ui/BaseModal';
import { FiEdit2, FiUpload, FiUser, FiMail, FiPhone, FiMapPin, FiCamera, FiArrowLeft } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [picModal, setpicModal] = useState(false);
    const [profile, setProfile] = useState('');

    const { register, handleSubmit } = useForm({});

    const { AccessToken, setUser, user, Email, Role } = useContext(CreateContext);
    const navigate = useNavigate();

    function onCloseModal() {
        setIsModalOpen(false);
    }

    const handleEditNote = async (data) => {
        try {
            const res = await axiosInstance.post(`/changeUserName`, data, {
            });

            if (res.data.success) {
                const userName = res.data.message.userName;
                localStorage.setItem("userName", userName);
                setUser(userName)
                toast.success("UserName Updated Success");
            }
            setIsModalOpen(false);

        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to update Username");
            console.error("Error updating UserName:", error.message);
        }
    };

    useEffect(() => {
        async function getUser() {
            try {
                const res = await axiosInstance.get(`/getUser`);
                if (res.data.success) {
                    setProfile(res.data.searchUser.profilePic)
                }
            } catch (error) {
                console.error(error);
                toast.error(error.response?.data?.error || "Something went wrong");
            }
        }
        getUser();
    }, [])

    const handleFileUpload = async (event) => {
        const file = event.target.files[0];
        try {
            const formData = new FormData();
            formData.append("profilePic", file);
            const res = await axiosInstance.post(`changeProfilePic`, formData, { headers: { 'Authorization': `Bearer ${AccessToken}`, "Content-Type": "multipart/form-data" } });
            if (res.data.success) {
                const apiBaseUrl = import.meta.env.VITE_API_URL || "http://localhost:3000";
                setProfile(`${apiBaseUrl}/uploads/${res.data.data}`);
                toast.success("File uploaded successfully!");
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to upload file");
            console.error("Error updating note:", error);
        }
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="mx-auto w-full max-w-6xl px-4 pb-16 pt-8 md:pt-12">
                <div className="mb-6">
                    <div className="flex items-center gap-4">
                        <button
                            type="button"
                            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-900 shadow-sm transition-all duration-300 hover:bg-gray-50"
                            onClick={() => navigate(Role === 'admin' ? '/admin' : '/blogs')}
                        >
                            <FiArrowLeft size={16} />
                            Back
                        </button>
                        <div>
                            <h1 className="text-2xl font-semibold tracking-tight text-gray-900 md:text-3xl">Profile</h1>
                            <p className="mt-1 text-sm text-gray-600">Manage your account details and profile picture.</p>
                        </div>
                    </div>
                </div>

                <div className="relative">
                    <div className="absolute -inset-4 rounded-[28px] bg-gradient-to-r from-indigo-600/10 to-violet-600/10 blur-2xl" />
                    <div className="relative rounded-2xl border border-gray-200 bg-white p-6 shadow-md">
                        <div className="flex flex-col gap-8 md:flex-row md:gap-12">
                            {/* Profile Picture + Actions */}
                            <div className="flex flex-col items-center md:items-start">
                                <img
                                    src={!profile ? userProfile : profile}
                                    alt="Profile Picture"
                                    className="h-32 w-32 rounded-2xl border-4 border-white object-cover shadow-md transition-transform duration-300 hover:scale-105 md:h-40 md:w-40"
                                />
                                <div className="mt-4 flex flex-col gap-3">
                                    <button
                                        type="button"
                                        className="inline-flex items-center justify-center gap-2 rounded-2xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-900 shadow-sm transition-all duration-300 hover:bg-gray-50"
                                        onClick={() => setIsModalOpen(true)}
                                    >
                                        <FiEdit2 size={16} />
                                        Edit username
                                    </button>
                                    <button
                                        type="button"
                                        className="inline-flex items-center justify-center gap-2 rounded-2xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-900 shadow-sm transition-all duration-300 hover:bg-gray-50"
                                        onClick={() => setpicModal(true)}
                                    >
                                        <FiCamera size={16} />
                                        Change picture
                                    </button>
                                </div>
                            </div>

                            {/* User Info */}
                            <div className="flex-1">
                                <div>
                                    <h2 className="text-2xl font-semibold text-gray-900">{user}</h2>
                                    <p className="mt-1 text-sm text-gray-600">{Email}</p>
                                </div>

                                <div className="mt-8 space-y-6">
                                    <div>
                                        <h3 className="text-sm font-semibold text-gray-900">About</h3>
                                        <p className="mt-1 text-sm text-gray-600">Software developer passionate about building clean, modern web experiences.</p>
                                    </div>

                                    <div>
                                        <h3 className="text-sm font-semibold text-gray-900">Contact</h3>
                                        <ul className="mt-2 space-y-2 text-sm text-gray-600">
                                            <li className="flex items-center gap-2">
                                                <FiMail size={16} className="text-gray-400" />
                                                {Email}
                                            </li>
                                            <li className="flex items-center gap-2">
                                                <FiPhone size={16} className="text-gray-400" />
                                                +1 (555) 123-4567
                                            </li>
                                            <li className="flex items-center gap-2">
                                                <FiMapPin size={16} className="text-gray-400" />
                                                San Francisco
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Edit Username Modal */}
            <BaseModal
                open={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Edit username"
                footer={
                    <button
                        type="button"
                        className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:opacity-95"
                        onClick={handleSubmit(handleEditNote)}
                    >
                        Save
                    </button>
                }
            >
                <div className="space-y-4">
                    <div>
                        <label htmlFor="userName" className="block text-xs font-medium text-gray-600">Username</label>
                        <input
                            id="userName"
                            {...register('userName')}
                            placeholder="Enter new username"
                            className="mt-1 block w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20"
                        />
                    </div>
                </div>
            </BaseModal>

            {/* Upload Picture Modal */}
            <BaseModal
                open={picModal}
                onClose={() => setpicModal(false)}
                title="Upload profile picture"
                footer={
                    <button
                        type="button"
                        className="inline-flex items-center justify-center rounded-2xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-900 shadow-sm transition-all duration-300 hover:bg-gray-50"
                        onClick={() => setpicModal(false)}
                    >
                        Close
                    </button>
                }
            >
                <div className="space-y-4">
                    <div>
                        <label htmlFor="profilePic" className="block text-xs font-medium text-gray-600">Select image</label>
                        <input
                            id="profilePic"
                            type="file"
                            accept=".png, .jpg, .jpeg"
                            onChange={handleFileUpload}
                            className="mt-1 block w-full text-sm file:mr-4 file:rounded-xl file:border-0 file:bg-indigo-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-indigo-700 hover:file:bg-indigo-100"
                        />
                    </div>
                </div>
            </BaseModal>
        </div>
    )
}