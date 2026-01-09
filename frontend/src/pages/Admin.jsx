// import React, { useContext, useEffect, useState } from 'react';
// import Navbar from '../components/Navbar';
// import axiosInstance from '../utils/axiosInstance';
// import { useNavigate } from 'react-router-dom';
// import { MdDelete, MdAddCircle } from "react-icons/md";
// import { toast } from 'react-toastify';
// import { CreateContext } from '../context/myContext';
// // import { IoChatbubbleEllipsesOutline, IoSend } from "react-icons/io5";
// import { IoChatbubbleEllipsesOutline, IoSendOutline } from "react-icons/io5";
// import { Modal } from "flowbite-react";
// import axios from 'axios';
// import { io } from 'socket.io-client';

// const socket = io("http://localhost:3000"); // Adjust the URL as necessary

// export default function Admin() {
//     const [users, setUsers] = useState([]);
//     const { uId, setuId, adminId } = useContext(CreateContext);
//     const [openModal, setOpenModal] = useState(false);
//     const [user, setUser ] = useState({});
//     const [messages, setMessages] = useState([]);
//     const [messageInput, setMessageInput] = useState("");

//     const navigate = useNavigate();

//     useEffect(() => {
//         getUsers();
//         socket.on("receiveMessage", (data) => {
//             setMessages((prevMessages) => [
//                 ...prevMessages,
//                 { userId_Sender: data.senderId, message: data.message },
//             ]);
//         });

//         return () => {
//             socket.off("receiveMessage");
//         };
//     }, []);

//     async function getUsers() {
//         try {
//             const res = await axiosInstance.get("/admin/allUser");
//             if (res.data.success) {
//                 setUsers(res.data.data);
//                 socket.emit("join_room", adminId);
//             }
//         } catch (error) {
//             console.error(error.response?.data?.message || error.message);
//         }
//     }

//     async function handleUserDelete(id) {
//         try {
//             const res = await axiosInstance.delete(`/admin/deleteUser/${id}`);
//             if (res.data.success) {
//                 toast.success("User  deleted successfully.");
//                 getUsers();
//             } else {
//                 toast.error("Failed to delete user.");
//             }
//         } catch (error) {
//             console.error("Error deleting user:", error.message);
//         }
//     }


//     const toggleModal = async (user) => {
//         if (!openModal) {
//             setUser(user);  // ✅ Set the selected user before fetching messages
//             try {
//                 const res = await axios.post("http://localhost:3000/chat/getChat", {
//                     senderId: adminId,
//                     receiverId: user._id,
//                 });
//                 if (res.data.success) {
//                     setMessages(res.data.data);
//                 }
//             } catch (error) {
//                 console.error("Error fetching chat:", error.message);
//             }
//         }
//         setOpenModal(!openModal);
//     };
    
//     const sendMessage = async () => {
//         if (!messageInput.trim()) return;

//         const newMessage = {
//             senderId: adminId,
//             receiverId: user._id,
//             message: messageInput.trim(),
//         };
//         socket.emit("sendMessage",newMessage)

//         try {
//             await axios.post("http://localhost:3000/chat/sendChat", newMessage);
//             setMessages((prevMessages) => [
//                 ...prevMessages,
//                 { userId_Sender: adminId, message: messageInput.trim() },
//             ]);
//             setMessageInput("");
//         } catch (error) {
//             console.error("Error sending message:", error.message);
//         }
//     };

//     return (
//         <div>
//             <Navbar />
//             <h1 className='text-2xl mt-5 font-bold'>All Users</h1>
//             <div className="mt-5 relative overflow-x-auto shadow-md sm:rounded-lg">
//                 <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
//                     <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
//                         <tr>
//                             <th className="px-6 py-3 text-center">User  Name</th>
//                             <th className="px-6 py-3 text-center">Email</th>
//                             <th className="px-6 py-3 text-center">Add blog</th>
//                             <th className="px-6 py-3 text-center">Start Chat</th>
//                             <th className="px-6 py-3 text-center">Delete User</th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {users.map((user, index) => (
//                             <tr key={index} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
//                                 <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white text-center">
//                                     {user.userName}
//                                 </td>
//                                 <td className="px-6 py-4 text-center">{user.email}</td>
//                                 <td className="px-6 py-4 text-center">
//                                     <button onClick={() => { setuId(user._id); navigate("/addNote"); }}>
//                                         <MdAddCircle size={25} />
//                                     </button>
//                                 </td>
//                                 <td className="px-6 py-4 text-center">
//                                     <IoChatbubbleEllipsesOutline size={25} className="cursor-pointer mx-auto" onClick={() => toggleModal(user)} />
//                                 </td>
//                                 <td className="px-6 py-4 text-center">
//                                     <button onClick={() => handleUserDelete(user._id)}>
//                                         <MdDelete color='red' size={25} className="mx-auto" />
//                                     </button>
//                                 </td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//             </div>

//             {openModal && (
//                 <Modal dismissible show={openModal} onClose={() => setOpenModal(false)}>
//                     <Modal.Header>Chat With {user.userName}</Modal.Header>
//                     <Modal.Body>
//                         <div className="space-y-6">
//                             <div className="p-4 overflow-y-auto space-y-3 max-h-[350px]">
//                                 {messages.map((msg, index) => (
//                                     <div
//                                         key={index}
//                                         className={`p-2 rounded-lg max-w-[70%] ${msg.userId_Sender === adminId
//                                             ? "bg-green-100 self-end ml-auto text-right"
//                                             : "bg-blue-100 self-start text-left"
//                                             }`}
//                                     >
//                                         {msg.message}
//                                     </div>
//                                 ))}
//                             </div>
//                         </div>
//                     </Modal.Body>
//                     <Modal.Footer>
//                         <div className="p-4 flex mx-auto justify-center space-x-2 w-full">
//                             <input
//                                 type="text"
//                                 placeholder="Type a message..."
//                                 className="w-full p-2 border rounded-lg"
//                                 value={messageInput}
//                                 onChange={(e) => setMessageInput(e.target.value)}
//                             />
//                             <button
//                                 className="p-2 bg-blue-500 text-white rounded-full"
//                                 onClick={sendMessage}
//                             >
//                                 {/* <IoSend size={24} /> */}
//                                 <IoSendOutline size={24} />
//                             </button>
//                         </div>
//                     </Modal.Footer>
//                 </Modal>
//             )}
//         </div>
//     );
// }

import { useContext, useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import axiosInstance from '../utils/axiosInstance';
import { useNavigate } from 'react-router-dom';
import { MdDelete, MdAddCircle } from "react-icons/md";
import { toast } from 'react-toastify';
import { CreateContext } from '../context/myContext';
import { IoChatbubbleEllipsesOutline } from "react-icons/io5";
import { FiSend } from "react-icons/fi";
import BaseModal from "../components/ui/BaseModal";
// import { io } from 'socket.io-client';

// const socket = io("http://localhost:3000"); // Adjust as necessary

export default function Admin() {
    const [users, setUsers] = useState([]);
    const { setuId, adminId } = useContext(CreateContext);
    const [openModal, setOpenModal] = useState(false);
    const [user, setUser] = useState({});
    const [messages, setMessages] = useState([]);
    const [messageInput, setMessageInput] = useState("");
    const [isChatLoading, setIsChatLoading] = useState(false);
    const [chatError, setChatError] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        getUsers();

        // socket.on("receiveMessage", (data) => {
        //     setMessages((prevMessages) => [
        //         ...prevMessages,
        //         { userId_Sender: data.senderId, message: data.message },
        //     ]);
        // });

        return () => {
            // socket.off("receiveMessage");
        };
    }, []);

    async function getUsers() {
        try {
            const res = await axiosInstance.get("/admin/allUser");
            if (res.data.success) {
                setUsers(res.data.data);
                // socket.emit("join_room", adminId);
            }
        } catch (error) {
            console.error(error.response?.data?.message || error.message);
        }
    }

    async function handleUserDelete(id) {
        try {
            const res = await axiosInstance.delete(`/admin/deleteUser/${id}`);
            if (res.data.success) {
                toast.success("User deleted successfully.");
                getUsers();
            } else {
                toast.error("Failed to delete user.");
            }
        } catch (error) {
            console.error("Error deleting user:", error.message);
        }
    }

    const toggleModal = async (selectedUser) => {
        if (openModal) {
            setOpenModal(false);
            return;
        }

        setUser(selectedUser);
        setIsChatLoading(true);
        setChatError("");
        try {
            const res = await axiosInstance.post("/chat/getChat", {
                senderId: adminId,
                receiverId: selectedUser._id,
            });
            if (res.data.success) {
                setMessages(res.data.data || []);
            } else {
                setMessages([]);
                setChatError(res.data?.message || "Failed to load chat.");
            }
            setOpenModal(true);
        } catch (error) {
            setMessages([]);
            setChatError(error.response?.data?.message || "Failed to load chat.");
            setOpenModal(true);
        } finally {
            setIsChatLoading(false);
        }
    };

    // const sendMessage = async () => {
    //     if (!messageInput.trim()) return;

    //     const newMessage = {
    //         senderId: adminId,
    //         receiverId: user._id,
    //         message: messageInput.trim(),
    //     };
    //     socket.emit("sendMessage", newMessage);

    //     try {
    //         await axios.post("http://localhost:3000/chat/sendChat", newMessage);
    //         setMessages((prevMessages) => [
    //             ...prevMessages,
    //             { userId_Sender: adminId, message: messageInput.trim() },
    //         ]);
    //         setMessageInput("");
    //     } catch (error) {
    //         console.error("Error sending message:", error.message);
    //     }
    // };

    const sendMessage = async () => {
        if (!messageInput.trim()) return;
    
        const newMessage = {
            senderId: adminId,
            receiverId: user._id,
            message: messageInput.trim(),
        };
    
        // Update the messages state immediately
        setMessages((prevMessages) => [
            ...prevMessages,
            { userId_Sender: adminId, message: messageInput.trim() },
        ]);
    
        try {
            await axiosInstance.post("/chat/sendChat", newMessage);
            setMessageInput("");
        } catch (error) {
            console.error("Error sending message:", error.message);
            toast.error(error.response?.data?.message || "Failed to send message");
        }
    };
    
    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="mx-auto w-full max-w-6xl px-4 pb-16 pt-8 md:pt-12">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight text-gray-900 md:text-3xl">Admin</h1>
                        <p className="mt-1 text-sm text-gray-600">Manage users, create posts on behalf of users, and start chats.</p>
                    </div>
                    <div className="rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm shadow-md">
                        <span className="text-gray-600">Total users</span>
                        <span className="ml-2 font-semibold text-gray-900">{users.length}</span>
                    </div>
                </div>

                <div className="mt-6 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-md">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-gray-50 text-xs uppercase text-gray-600">
                                <tr>
                                    <th className="px-6 py-4">User</th>
                                    <th className="px-6 py-4">Email</th>
                                    <th className="px-6 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {users.map((rowUser) => (
                                    <tr key={rowUser._id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4">
                                            <div className="font-semibold text-gray-900">{rowUser.userName}</div>
                                            <div className="mt-0.5 text-xs text-gray-500">ID: {rowUser._id}</div>
                                        </td>
                                        <td className="px-6 py-4 text-gray-700">{rowUser.email}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    type="button"
                                                    className="inline-flex items-center gap-2 rounded-2xl border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm transition-all duration-300 hover:bg-gray-50"
                                                    onClick={() => {
                                                        setuId(rowUser._id);
                                                        navigate("/addBlog");
                                                    }}
                                                >
                                                    <MdAddCircle size={18} />
                                                    Add post
                                                </button>

                                                <button
                                                    type="button"
                                                    className="inline-flex items-center justify-center rounded-2xl border border-gray-200 bg-white p-2 text-gray-700 shadow-sm transition-all duration-300 hover:bg-gray-50"
                                                    onClick={() => toggleModal(rowUser)}
                                                    aria-label="Start chat"
                                                >
                                                    <IoChatbubbleEllipsesOutline size={20} />
                                                </button>

                                                <button
                                                    type="button"
                                                    className="inline-flex items-center justify-center rounded-2xl border border-red-200 bg-white p-2 text-red-600 shadow-sm transition-all duration-300 hover:bg-red-50"
                                                    onClick={() => handleUserDelete(rowUser._id)}
                                                    aria-label="Delete user"
                                                >
                                                    <MdDelete size={20} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <BaseModal
                open={openModal}
                onClose={() => setOpenModal(false)}
                title={user?.userName ? `Chat with ${user.userName}` : "Chat"}
                footer={
                    <div className="flex w-full items-center gap-2">
                        <input
                            type="text"
                            placeholder="Type a message..."
                            className="block w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20"
                            value={messageInput}
                            onChange={(e) => setMessageInput(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    e.preventDefault();
                                    sendMessage();
                                }
                            }}
                        />
                        <button
                            type="button"
                            className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:opacity-95"
                            onClick={sendMessage}
                        >
                            <FiSend size={16} />
                        </button>
                    </div>
                }
            >
                <div className="space-y-3">
                    {chatError ? (
                        <div className="rounded-xl border border-red-100 bg-white p-4">
                            <p className="text-sm font-semibold text-gray-900">Couldn’t load chat</p>
                            <p className="mt-1 text-sm text-gray-600">{chatError}</p>
                        </div>
                    ) : null}

                    <div className="max-h-[380px] space-y-2 overflow-y-auto rounded-2xl border border-gray-100 bg-gray-50 p-4">
                        {isChatLoading ? (
                            <div className="animate-pulse space-y-3">
                                <div className="h-4 w-2/3 rounded bg-gray-200" />
                                <div className="h-4 w-1/2 rounded bg-gray-200" />
                                <div className="h-4 w-3/4 rounded bg-gray-200" />
                            </div>
                        ) : messages.length > 0 ? (
                            messages.map((msg, index) => (
                                <div
                                    key={index}
                                    className={`w-full ${msg.userId_Sender === adminId ? 'text-right' : 'text-left'}`}
                                >
                                    <div
                                        className={`inline-block max-w-[80%] rounded-2xl px-3 py-2 text-sm shadow-sm ${msg.userId_Sender === adminId
                                            ? 'bg-white text-gray-900'
                                            : 'bg-indigo-600 text-white'
                                            }`}
                                    >
                                        {msg.message}
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="text-center text-sm text-gray-600">No messages yet.</div>
                        )}
                    </div>
                </div>
            </BaseModal>
        </div>
    );
}
