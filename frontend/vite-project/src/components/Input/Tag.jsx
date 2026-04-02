import React, { useState } from "react";
import { IoMdAdd, IoMdClose } from "react-icons/io";

const Tag = ({ tags = [], setTags }) => {
  const [inputValue, setInputValue] = useState("");

  const addTag = () => {
    const trimmedValue = inputValue.trim();

    if (!trimmedValue || tags.includes(trimmedValue)) {
      setInputValue("");
      return;
    }

    setTags([...tags, trimmedValue]);
    setInputValue("");
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      addTag();
    }
  };

  const removeTag = (tagToRemove) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex max-w-full items-center gap-2 rounded-full border border-green-200 bg-green-50 px-3 py-1 text-xs text-green-700 sm:text-sm"
          >
            <span className="truncate">#{tag}</span>
            <button
              type="button"
              onClick={() => removeTag(tag)}
              className="text-green-700 transition hover:text-red-500"
              aria-label={`Remove ${tag}`}
            >
              <IoMdClose />
            </button>
          </span>
        ))}
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Add a tag and press Enter"
          className="w-full rounded-lg border border-green-200 bg-green-50 px-3 py-2.5 text-sm outline-none transition focus:border-green-400 sm:text-base"
        />
        <button
          type="button"
          onClick={addTag}
          className="inline-flex w-full items-center justify-center gap-1 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-green-700 sm:w-auto"
        >
          <IoMdAdd />
          Add
        </button>
      </div>
    </div>
  );
};

export default Tag;
