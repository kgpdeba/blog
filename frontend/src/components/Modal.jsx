import { useContext } from "react";
import { HiOutlineExclamationCircle } from "react-icons/hi";
import { CreateContext } from "../context/myContext";
import { toast } from "react-toastify";
import axiosInstance from "../utils/axiosInstance";
import BaseModal from "./ui/BaseModal";

export default function ModalComponent({ deleteModal, setDeleteModal, id, fetchblog }) {
  const { AccessToken } = useContext(CreateContext);

  // Delete note 
  async function handleDelete() {
    if (!AccessToken) {
      toast.error("Unauthorized. Please log in.");
      return;
    }
    try {
      const res = await axiosInstance.delete(`/note/deleteBlog/${id}`);

      if (res.data.success) {
        toast.success("Note deleted successfully.");
        setDeleteModal(false); 
        fetchblog();
      } else {
        toast.error("Failed to delete the note.");
      }
    } catch (error) {
      console.error("Error deleting note:", error);
      toast.error(error.response?.data?.message || "Error deleting note.");
    }
  }


  return (
    <BaseModal
      open={deleteModal}
      onClose={() => setDeleteModal(false)}
      title="Delete post"
      footer={
        <>
          <button
            type="button"
            className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-900 shadow-sm transition-all duration-300 hover:bg-gray-50"
            onClick={() => setDeleteModal(false)}
          >
            Cancel
          </button>
          <button
            type="button"
            className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:bg-red-700"
            onClick={handleDelete}
          >
            Delete
          </button>
        </>
      }
    >
      <div className="text-center">
        <HiOutlineExclamationCircle className="mx-auto mb-4 h-12 w-12 text-gray-400" />
        <h3 className="text-base font-semibold text-gray-900">Are you sure?</h3>
        <p className="mt-1 text-sm text-gray-600">This action can’t be undone.</p>
      </div>
    </BaseModal>
  );
}



