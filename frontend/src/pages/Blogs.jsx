import React, { useContext, useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Card from '../components/Card';
import { IoAddCircleSharp } from "react-icons/io5";
import { useNavigate } from 'react-router-dom';
import { CreateContext } from '../context/myContext';
import axiosInstance from '../utils/axiosInstance';

export default function Blogs() {
  const navigate = useNavigate();
  const { isLoggedIn, Role, Logout } = useContext(CreateContext);

  const [blog, setblog] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [debouncedSearchText, setDebouncedSearchText] = useState("");
  const [sortField, setSortField] = useState("title");
  const [sortOrder, setSortOrder] = useState("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const limit = 5; 

  // Debouncing the search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchText(searchText);
    }, 300); // 300ms delay

    return () => clearTimeout(timer); 
  }, [searchText]);

  async function fetchblog(page = 1) {
    try {
      setIsLoading(true);
      setError("");
      const res = await axiosInstance.post(
        `/note/searchSortPaginate?sortField=${sortField}&sortOrder=${sortOrder}&page=${page}&limit=${limit}`,
        { searchText: debouncedSearchText }
      );

      if (res.data.success) {
        setblog(res.data.data || []);
        setCurrentPage(res.data.pagination?.currentPage || page);
        setTotalPages(Math.max(1, res.data.pagination?.totalPages || 1));
      }
    } catch (error) {
      console.error("Error fetching blog:", error.message);
      setError(error.response?.data?.message || "Failed to load blogs.");
    } finally {
      setIsLoading(false);
    }
  }

  // Handle sorting change
  const handleSortChange = (e) => {
    const [field, order] = e.target.value.split("-");
    setSortField(field);
    setSortOrder(order);
  };

  // Handle page change
  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      fetchblog(page);
    }
  };


  useEffect(() => {
    fetchblog(currentPage);
  }, [isLoggedIn, debouncedSearchText, sortField, sortOrder, currentPage]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="mx-auto w-full max-w-6xl px-4 pb-16 pt-8 md:pt-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-gray-900 md:text-3xl">Blogs</h1>
            <p className="mt-1 text-sm text-gray-600">Search, sort and manage your posts.</p>
          </div>
          <div className="flex items-center gap-3">
            {Role === 'user' ? (
              <button
                type="button"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:opacity-95"
                onClick={() => navigate("/addBlog")}
              >
                <IoAddCircleSharp size={22} />
                Create Post
              </button>
            ) : null}

            {isLoggedIn ? (
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-2xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-900 shadow-sm transition-all duration-300 hover:bg-gray-50"
                onClick={() => {
                  Logout();
                  navigate("/login");
                }}
              >
                Logout
              </button>
            ) : null}
          </div>
        </div>

      {/* Search Bar */}
        <div className="mt-8 grid grid-cols-1 gap-3 rounded-2xl bg-white p-4 shadow-md sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label htmlFor="search" className="block text-xs font-medium text-gray-600">Search</label>
            <input
              id="search"
              name="search"
              className="mt-1 block w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20"
              placeholder="Search by title"
              type="search"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="sort" className="block text-xs font-medium text-gray-600">Sort</label>
            <select
              id="sort"
              className="mt-1 block w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm outline-none transition-all duration-300 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20"
              onChange={handleSortChange}
              value={`${sortField}-${sortOrder}`}
            >
              <option value="title-asc">Title (A-Z)</option>
              <option value="title-desc">Title (Z-A)</option>
              <option value="content-asc">Content (A-Z)</option>
              <option value="content-desc">Content (Z-A)</option>
            </select>
          </div>
        </div>

        {isLoggedIn ? (
          isLoading ? (
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div key={idx} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-md">
                  <div className="animate-pulse">
                    <div className="flex items-center justify-between gap-4">
                      <div className="h-4 w-2/3 rounded bg-gray-200" />
                      <div className="h-4 w-16 rounded bg-gray-200" />
                    </div>
                    <div className="mt-4 h-3 w-full rounded bg-gray-200" />
                    <div className="mt-2 h-3 w-5/6 rounded bg-gray-200" />
                    <div className="mt-2 h-3 w-4/6 rounded bg-gray-200" />
                    <div className="mt-6 h-8 w-24 rounded-xl bg-gray-200" />
                  </div>
                </div>
              ))}
            </div>
          ) : blog.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
              {blog.map((note) => (
                <Card
                  title={note.title}
                  userName={note.userId?.userName}
                  content={note.content}
                  key={note._id}
                  id={note._id}
                  pic={note.pic}
                  setblog={setblog}
                  blog={blog}
                  fetchblog={fetchblog}
                />
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-dashed border-gray-200 bg-white p-10 text-center shadow-md">
              <p className="text-sm font-semibold text-gray-900">No posts found</p>
              <p className="mt-1 text-sm text-gray-600">Try a different search or create a new post.</p>
              {Role === 'user' ? (
                <button
                  type="button"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:opacity-95"
                  onClick={() => navigate("/addBlog")}
                >
                  <IoAddCircleSharp size={20} />
                  Create your first post
                </button>
              ) : null}
            </div>
          )
        ) : (
          <div className="mt-10 rounded-2xl border border-gray-200 bg-white p-10 text-center shadow-md">
            <p className="text-sm font-semibold text-gray-900">Please sign in</p>
            <p className="mt-1 text-sm text-gray-600">Login to view and manage your posts.</p>
            <button
              type="button"
              className="mt-5 inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:opacity-95"
              onClick={() => navigate("/login")}
            >
              Go to login
            </button>
          </div>
        )}

        {/* Pagination */}
        <div className="mt-10 flex items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-md">
          <button
            type="button"
            className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm transition-all duration-300 hover:bg-gray-50 disabled:opacity-50"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1 || isLoading}
          >
            Previous
          </button>

          <span className="text-sm text-gray-600">Page <span className="font-semibold text-gray-900">{currentPage}</span> of <span className="font-semibold text-gray-900">{totalPages}</span></span>

          <button
            type="button"
            className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm transition-all duration-300 hover:bg-gray-50 disabled:opacity-50"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages || isLoading}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}









