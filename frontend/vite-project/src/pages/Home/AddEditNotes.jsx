import React, { useState, useEffect } from "react";
import Tag from "../../components/Input/Tag";
import { MdClose } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../utils/axiosinstance";

const AddEditNotes = ({ noteData, type, getAllNotes, onClose }) => {
  const navigate = useNavigate();
  const [title, setTitle] = useState(noteData?.title || "");
  const [content, setContent] = useState(noteData?.content || "");
  const [tags, setTags] = useState(noteData?.tags || []);
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const getRequestErrorMessage = (error) => {
    if (!error.response) {
      return "Cannot connect to the server. Please make sure the backend is running.";
    }

    if (error.response.status === 401 || error.response.status === 403) {
      localStorage.removeItem("token");
      onClose();
      navigate("/login");
      return "Your session expired. Please log in again.";
    }

    return error.response.data?.message || "Something went wrong";
  };

  useEffect(() => {
    document.getElementById("title-input")?.focus();
  }, []);

  const addNewNote = async () => {
    setIsSubmitting(true);

    try {
      const response = await axiosInstance.post("/add-note", {
        title,
        content,
        tags,
      });

      if (response.data && response.data.note) {
        getAllNotes();
        onClose();
      }
    } catch (error) {
      const msg = getRequestErrorMessage(error);
      setError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const editNote = async () => {
    setIsSubmitting(true);

    const noteId = noteData?._id;

    try {
      const response = await axiosInstance.put(`/edit-note/${noteId}`, {
        title,
        content,
        tags,
      });

      if (response.data && response.data.note) {
        getAllNotes();
        onClose();
      }
    } catch (error) {
      const msg = getRequestErrorMessage(error);
      setError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddNote = () => {
    if (!title) {
      setError("Please enter the title");
      document.getElementById("title-input")?.focus();
      return;
    }

    if (!content) {
      setError("Please enter the content");
      document.getElementById("content-input")?.focus();
      return;
    }

    setError("");

    if (type === "edit") {
      editNote();
    } else {
      addNewNote();
    }
  };

  return (
    <div
      className="relative mx-auto w-full max-w-full rounded-lg border border-green-200 bg-white p-4 shadow-lg sm:p-6"
    >
      <button
        className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-green-50 text-slate-700 shadow-sm transition hover:bg-green-100 sm:right-3 sm:top-3 sm:h-10 sm:w-10"
        onClick={onClose}
      >
        <MdClose className="text-lg sm:text-xl" />
      </button>

      <div className="flex flex-col">
        <label className="text-green-600 font-medium tracking-wider text-sm sm:text-base">
          TITLE
        </label>

        <input
          id="title-input"
          type="text"
          className="w-full border-b-2 border-transparent pr-10 text-lg text-slate-800 outline-none transition-colors focus:border-green-300 sm:pr-12 sm:text-2xl"
          placeholder="Study Data Structures"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-2 mt-4 sm:mt-6">
        <label className="input-label text-green-600 font-medium tracking-wider text-sm">
          CONTENT
        </label>

        <textarea
          id="content-input"
          placeholder="Write your note content here..."
          rows={6}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="min-h-32 rounded-lg bg-green-50 p-3 text-sm text-slate-700 outline-none transition-colors focus:bg-green-100 focus:shadow-inner sm:min-h-40 sm:p-4 sm:text-base"
        />
      </div>

      <div className="mt-4 sm:mt-5 cursor-pointer">
        <label className="text-green-600 font-medium tracking-wider text-sm sm:text-base">
          TAGS
        </label>

        <Tag tags={tags} setTags={setTags} />
      </div>

      {error && (
        <p
          className="text-red-500 text-xs pt-3 sm:pt-4 flex items-center"
        >
          {error}
        </p>
      )}

      <button
        className={`btn-primary font-medium px-4 py-2 sm:px-5 sm:py-3 
  bg-gradient-to-r from-green-600 to-emerald-600 
  hover:from-green-700 hover:to-emerald-700 
  ${isSubmitting ? "opacity-80 cursor-not-allowed" : ""} mt-5 w-full rounded-lg text-sm text-white sm:mt-6 sm:text-base`}
        onClick={handleAddNote}
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <span className="flex items-center justify-center">
            <svg
              className="animate-spin mr-2 h-4 w-4 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 
        5.291A7.962 7.962 0 0114 12H0c0 3.042 
        1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>

            <span>{type === "edit" ? "UPDATING..." : "ADDING..."}</span>
          </span>
        ) : (
          <span>{type === "edit" ? "UPDATE" : "ADD"}</span>
        )}
      </button>
    </div>
  );
};


export default AddEditNotes;
