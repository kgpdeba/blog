import React, { useContext, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { yupResolver } from '@hookform/resolvers/yup';
import { noteValidation } from '../validation/userValidation';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { CreateContext } from '../context/myContext';
import { toast } from 'react-toastify';
import axiosInstance from '../utils/axiosInstance';

export default function EditBlog() {
    const { register, handleSubmit, formState: { errors }, setValue } = useForm({
        resolver: yupResolver(noteValidation),
    });

    const { AccessToken } = useContext(CreateContext);
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        const getBlog = async () => {
            try {
                const res = await axiosInstance.get(`/note/getOneBlog/${id}`);

                if (res.data.success) {
                    const { title, content } = res.data.data;
                    setValue('title', title);
                    setValue('content', content);
                }
            } catch (error) {
                console.error("Error fetching blog:", error.message);
            }
        };

        if (id && AccessToken) {
            getBlog();
        }
    }, [id, AccessToken, setValue]);


    const handleEditNote = async (data) => {
        try {
            const res = await axiosInstance.put(`/note/updateBlog/${id}`, data, {});

            if (res.data.success) {
                toast.success("blog updated successfully!");
                navigate('/blogs');
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to update note");
            console.error("Error updating note:", error.message);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="mx-auto w-full max-w-6xl px-4 pb-16 pt-10 md:pt-12">
                <div className="mx-auto w-full max-w-2xl">
                    <div className="mb-6">
                        <h1 className="text-2xl font-semibold tracking-tight text-gray-900 md:text-3xl">Edit post</h1>
                        <p className="mt-1 text-sm text-gray-600">Update your title and content, then save changes.</p>
                    </div>

                    <div className="relative">
                        <div className="absolute -inset-4 rounded-[28px] bg-gradient-to-r from-indigo-600/10 to-violet-600/10 blur-2xl" />
                        <div className="relative rounded-2xl border border-gray-200 bg-white p-6 shadow-md">
                            <form onSubmit={handleSubmit(handleEditNote)} className="space-y-5">
                                <div>
                                    <label htmlFor="title" className="block text-xs font-medium text-gray-600">Title</label>
                                    <input
                                        type="text"
                                        id="title"
                                        {...register('title')}
                                        placeholder="Update the title"
                                        className={`mt-1 block w-full rounded-xl border bg-white px-3 py-2 text-sm text-gray-900 shadow-sm outline-none transition-all duration-300 placeholder:text-gray-400 focus:ring-2 ${errors.title ? 'border-red-300 focus:border-red-500 focus:ring-red-500/20' : 'border-gray-200 focus:border-indigo-600 focus:ring-indigo-600/20'}`}
                                    />
                                    <p className="mt-1 min-h-[16px] text-xs font-semibold text-red-600">{errors.title?.message || ""}</p>
                                </div>

                                <div>
                                    <label htmlFor="content" className="block text-xs font-medium text-gray-600">Content</label>
                                    <textarea
                                        id="content"
                                        {...register('content')}
                                        placeholder="Update the content"
                                        className={`mt-1 block min-h-[180px] w-full resize-y rounded-xl border bg-white px-3 py-2 text-sm text-gray-900 shadow-sm outline-none transition-all duration-300 placeholder:text-gray-400 focus:ring-2 ${errors.content ? 'border-red-300 focus:border-red-500 focus:ring-red-500/20' : 'border-gray-200 focus:border-indigo-600 focus:ring-indigo-600/20'}`}
                                    />
                                    <p className="mt-1 min-h-[16px] text-xs font-semibold text-red-600">{errors.content?.message || ""}</p>
                                </div>

                                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
                                    <button
                                        type="button"
                                        className="inline-flex items-center justify-center rounded-2xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-900 shadow-sm transition-all duration-300 hover:bg-gray-50"
                                        onClick={() => navigate("/blogs")}
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:opacity-95"
                                        type='submit'
                                    >
                                        Save changes
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}



