import React from "react";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { IoMdClose } from "react-icons/io";

const SearchBar = ({ value, onChange, handleSearch, onClearSearch }) => {
  return (
    <div className="flex w-full min-w-0 items-center rounded-xl border border-green-200 bg-white px-3 py-1 shadow-sm transition focus-within:border-green-500 sm:max-w-sm sm:px-4">
      <input
        type="text"
        placeholder="Search Notes"
        className="w-full min-w-0 bg-transparent py-2.5 text-sm outline-none placeholder:text-gray-400 sm:py-[11px]"
        value={value}
        onChange={onChange}
      />

      {value && (
        <button
          type="button"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full text-gray-500 transition hover:bg-red-50 hover:text-red-500"
          onClick={onClearSearch}
          aria-label="Clear search"
        >
          <IoMdClose />
        </button>
      )}

      <button
        type="button"
        className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-full text-gray-500 transition hover:bg-green-50 hover:text-green-600"
        onClick={handleSearch}
        aria-label="Search notes"
      >
        <FaMagnifyingGlass />
      </button>
    </div>
  );
};

export default SearchBar;
