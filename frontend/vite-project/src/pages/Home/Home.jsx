import React, { useCallback, useEffect, useState } from "react";
import { MdAdd, MdOutlineNotes } from "react-icons/md";
import Modal from "react-modal";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../utils/axiosinstance";
import Navbar from "../../components/Navbar/NavBar";
import NoteCard from "../../components/Cards/NoteCard";
import EmptyCard from "../../components/EmptyCard/EmptyCard";
import AddEditNotes from "./AddEditNotes";

const initialModalState = {
  isShown: false,
  type: "add",
  data: null,
};

const Home = () => {
  const navigate = useNavigate();
  const [openAddEditModal, setOpenAddEditModal] = useState(initialModalState);
  const [allNotes, setAllNotes] = useState([]);
  const [userInfo, setUserInfo] = useState(null);
  const [isSearch, setIsSearch] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const closeModal = () => {
    setOpenAddEditModal(initialModalState);
  };

  const handleAuthError = useCallback((error) => {
    if (error?.response?.status === 401 || error?.response?.status === 403) {
      localStorage.removeItem("token");
      navigate("/login");
      return true;
    }

    return false;
  }, [navigate]);

  const getUserInfo = useCallback(async () => {
    try {
      const response = await axiosInstance.get("/get-user");

      if (response.data?.user) {
        setUserInfo(response.data.user);
      }
    } catch (error) {
      handleAuthError(error);
    }
  }, [handleAuthError]);

  const getAllNotes = useCallback(async () => {
    setIsLoading(true);

    try {
      const response = await axiosInstance.get("/get-all-notes");
      setAllNotes(response.data?.notes || []);
    } catch (error) {
      if (!handleAuthError(error)) {
        setAllNotes([]);
      }
    } finally {
      setIsLoading(false);
    }
  }, [handleAuthError]);

  const deleteNote = async (note) => {
    try {
      const response = await axiosInstance.delete(`/delete-note/${note._id}`);

      if (!response.data?.error) {
        getAllNotes();
      }
    } catch (error) {
      handleAuthError(error);
    }
  };

  const onSearchNote = async (query) => {
    const trimmedQuery = query.trim();

    if (!trimmedQuery) {
      setIsSearch(false);
      getAllNotes();
      return;
    }

    setIsLoading(true);

    try {
      const response = await axiosInstance.get("/search-notes", {
        params: { query: trimmedQuery },
      });

      setIsSearch(true);
      setAllNotes(response.data?.notes || []);
    } catch (error) {
      if (!handleAuthError(error)) {
        setAllNotes([]);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const updateIsPinned = async (note) => {
    try {
      const response = await axiosInstance.put(
        `/update-note-pinned/${note._id}`,
        { isPinned: !note.isPinned },
      );

      if (response.data?.note) {
        getAllNotes();
      }
    } catch (error) {
      handleAuthError(error);
    }
  };

  const handleClearSearch = () => {
    setIsSearch(false);
    getAllNotes();
  };

  useEffect(() => {
    Modal.setAppElement("#root");

    const loadPage = async () => {
      await Promise.all([getUserInfo(), getAllNotes()]);
    };

    loadPage();
  }, [getAllNotes, getUserInfo]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50">
      <Navbar
        userInfo={userInfo}
        onSearchNote={onSearchNote}
        handleClearSearch={handleClearSearch}
      />

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <div className="mb-6 flex items-center gap-3 sm:mb-8">
          <div className="rounded-2xl bg-green-100 p-2.5 text-green-700 sm:p-3">
            <MdOutlineNotes className="text-2xl sm:text-3xl" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-800 sm:text-3xl">My Notes</h2>
            <p className="text-xs text-slate-500 sm:text-sm">
              Organize quick thoughts, plans, and reminders.
            </p>
          </div>
        </div>

        {isLoading ? (
          <div className="flex h-48 items-center justify-center">
            <div className="h-14 w-14 animate-spin rounded-full border-4 border-green-200 border-t-green-600" />
          </div>
        ) : allNotes.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {allNotes.map((item) => (
              <NoteCard
                key={item._id}
                title={item.title}
                date={item.createdOn}
                content={item.content}
                tags={item.tags}
                isPinned={item.isPinned}
                onEdit={() =>
                  setOpenAddEditModal({
                    isShown: true,
                    type: "edit",
                    data: item,
                  })
                }
                onDelete={() => deleteNote(item)}
                onPinNote={() => updateIsPinned(item)}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-green-100 bg-white/80 p-4 shadow-sm sm:p-6">
            <EmptyCard
              message={
                isSearch
                  ? "No notes matched your search."
                  : "Start creating your first note to build your collection."
              }
            />
          </div>
        )}
      </main>

      <button
        type="button"
        onClick={() =>
          setOpenAddEditModal({
            isShown: true,
            type: "add",
            data: null,
          })
        }
        className="fixed bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-600 text-white shadow-lg transition hover:bg-green-700 sm:bottom-6 sm:right-6 sm:h-14 sm:w-14"
        aria-label="Add note"
      >
        <MdAdd className="text-2xl sm:text-3xl" />
      </button>

      <Modal
        isOpen={openAddEditModal.isShown}
        onRequestClose={closeModal}
        className="mx-auto mt-10 w-full max-w-2xl rounded-2xl bg-white p-4 outline-none sm:mt-20 sm:p-6"
        overlayClassName="fixed inset-0 z-30 flex items-start justify-center overflow-y-auto bg-black/40 px-4 py-4 backdrop-blur-sm sm:py-8"
        contentLabel="Add or edit note"
      >
        <AddEditNotes
          type={openAddEditModal.type}
          noteData={openAddEditModal.data}
          onClose={closeModal}
          getAllNotes={getAllNotes}
        />
      </Modal>
    </div>
  );
};

export default Home;
