import React from "react";
import moment from "moment";
import {
  MdCalendarToday,
  MdCreate,
  MdDelete,
  MdOutlinePushPin,
} from "react-icons/md";

const NoteCard = ({
  title,
  date,
  content,
  tags = [],
  isPinned,
  onEdit,
  onDelete,
  onPinNote,
}) => {
  const formattedDate = date
    ? moment(Number(date)).isValid()
      ? moment(Number(date)).format("Do MMM YYYY, h:mm A")
      : moment(date).format("Do MMM YYYY, h:mm A")
    : "No Date";

  const truncateContent = (text, maxLength = 100) => {
    if (!text) {
      return "";
    }

    return text.length <= maxLength ? text : `${text.slice(0, maxLength)}...`;
  };

  return (
    <article className="rounded-2xl border border-green-100 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-base font-semibold text-slate-800 sm:text-lg">
            {title}
          </h3>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <MdCalendarToday />
            <span>{formattedDate}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={onPinNote}
          className={`shrink-0 rounded-full p-2 transition ${
            isPinned
              ? "bg-green-100 text-green-700"
              : "text-slate-400 hover:bg-green-50 hover:text-green-700"
          }`}
          aria-label={isPinned ? "Unpin note" : "Pin note"}
        >
          <MdOutlinePushPin />
        </button>
      </div>

      <p className="mt-4 text-sm leading-6 text-slate-600">
        {truncateContent(content)}
      </p>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-green-50 px-2.5 py-1 text-xs font-medium text-green-700"
            >
              #{tag}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onEdit}
            className="rounded-full p-2.5 text-slate-500 transition hover:bg-green-50 hover:text-green-700"
            aria-label="Edit note"
          >
            <MdCreate />
          </button>
          <button
            type="button"
            onClick={onDelete}
            className="rounded-full p-2.5 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
            aria-label="Delete note"
          >
            <MdDelete />
          </button>
        </div>
      </div>
    </article>
  );
};

export default NoteCard;
