import React from "react";

const EmptyCard = ({ imgSrc = "/notes.jpg", message }) => {
  return (
    <div className="flex flex-col items-center justify-center mt-20 text-center">
      <img
        src={imgSrc}
        alt="notes"
        className="w-48 sm:w-72 opacity-95 drop-shadow-md rounded-xl"
      />

      <span className="block font-semibold text-lg text-[#16a34a] mt-6">Nothing here yet</span>

      <span className="text-sm text-[#b45309] sm:text-base font-medium leading-7 mt-2">
        {message ||
          "Start by adding your first note — your ideas deserve a place to grow!"}
      </span>

      <span className="text-xs italic mt-2">
        Click the <span className="font-semibold text-[#16a34a]">Add</span> button below to
        create a new note.
      </span>
    </div>
  );
};

export default EmptyCard;
