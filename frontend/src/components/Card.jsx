import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiEdit2, FiTrash2, FiUpload, FiArrowRight } from "react-icons/fi";
import { toast } from 'react-toastify';
import { CreateContext } from '../context/myContext';
import ModalComponent from './Modal';
import axiosInstance from '../utils/axiosInstance';
import BaseModal from "./ui/BaseModal";

export default function Card({ title, content, id, setblog, blog, pic, userName,fetchblog }) {
    const { AccessToken, Role } = useContext(CreateContext);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const [deleteModal, setDeleteModal] = useState(false);
    const [flag, setFlag] = useState(false);
    const [pics, setPics] = useState(pic);

    const apiBaseUrl = import.meta.env.VITE_API_URL || "http://localhost:3000";
    const coverUrl = pics ? `${apiBaseUrl}/uploads/${pics}` : "";


    const handleFileUpload = async (event) => {
        const file = event.target.files[0];
        try {
            const formData = new FormData();
            formData.append("pic", file);
            const res = await axiosInstance.post(`/note/pic/${id}`, formData, { headers: { 'Authorization': `Bearer ${AccessToken}`, "Content-Type": "multipart/form-data" } });


            if (res.data.success) {
                setPics(res.data.data)
                toast.success("File uploaded successfully!");
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to upload file");
            console.error("Error updating note:", error);
        }
    }


    function handleUpload() {
        setIsModalOpen(true);
        setFlag(true)
    }

    return (
        <>
            <div className="p-4">
                <div className="group relative w-full overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
                    {coverUrl ? (
                        <div className="relative h-36 w-full overflow-hidden bg-gray-100">
                            <img src={coverUrl} alt={title} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                        </div>
                    ) : null}

                    <div className="flex flex-col gap-4 p-5">
                        <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                                <h2 className="truncate text-base font-semibold text-gray-900 md:text-lg">{title}</h2>
                                {Role !== 'user' && userName ? (
                                    <p className="mt-1 text-xs font-medium text-gray-500">by {userName}</p>
                                ) : null}
                            </div>

                            {Role === 'user' ? (
                                <div className="flex items-center gap-1">
                                    <Link
                                        to={`/edit/${id}`}
                                        className="rounded-xl p-2 text-gray-500 transition-all duration-300 hover:bg-gray-50 hover:text-indigo-600"
                                        aria-label="Edit"
                                    >
                                        <FiEdit2 size={18} />
                                    </Link>
                                    <button
                                        type="button"
                                        className="rounded-xl p-2 text-gray-500 transition-all duration-300 hover:bg-gray-50 hover:text-red-600"
                                        onClick={() => setDeleteModal(true)}
                                        aria-label="Delete"
                                    >
                                        <FiTrash2 size={18} />
                                    </button>
                                    <button
                                        type="button"
                                        className="rounded-xl p-2 text-gray-500 transition-all duration-300 hover:bg-gray-50 hover:text-indigo-600"
                                        onClick={handleUpload}
                                        aria-label="Upload image"
                                    >
                                        <FiUpload size={18} />
                                    </button>
                                </div>
                            ) : null}
                        </div>

                        <p className="text-sm leading-6 text-gray-600 line-clamp-3">
                            {content}
                        </p>

                        <div className="flex items-center justify-between">
                            <button
                                type="button"
                                onClick={() => setIsModalOpen(true)}
                                className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 transition-all duration-300 hover:text-indigo-700"
                            >
                                Read
                                <FiArrowRight size={16} />
                            </button>

                            {coverUrl ? (
                                <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-700">Image</span>
                            ) : (
                                <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-700">Text</span>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <BaseModal
                open={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setFlag(false);
                }}
                title={flag === false ? `Post: ${title}` : "Upload Image"}
                footer={
                    <button
                        type="button"
                        className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-900 shadow-sm transition-all duration-300 hover:bg-gray-50"
                        onClick={() => {
                            setIsModalOpen(false);
                            setFlag(false);
                        }}
                    >
                        Close
                    </button>
                }
            >
                <div className="space-y-4">
                    {flag === true ? (
                        <div>
                            <label className="block text-xs font-medium text-gray-600">Select file</label>
                            <input
                                type='file'
                                accept=".png, .jpg, .jpeg"
                                onChange={handleFileUpload}
                                className="mt-2 block w-full text-sm"
                            />
                        </div>
                    ) : null}

                    {flag === false ? (
                        <p className="whitespace-pre-wrap break-words text-sm leading-6 text-gray-700">{content}</p>
                    ) : (
                        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-gray-50">
                            {pics ? (
                                <img
                                    src={coverUrl}
                                    alt={title}
                                    className="h-auto w-full"
                                />
                            ) : (
                                <div className="p-6 text-center text-sm text-gray-600">No image uploaded yet.</div>
                            )}
                        </div>
                    )}
                </div>
            </BaseModal>

            {deleteModal && (<ModalComponent deleteModal={deleteModal} setDeleteModal={setDeleteModal} id={id} blog={blog} setblog={setblog} fetchblog={fetchblog} />)}
        </>
    );
}