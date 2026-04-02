import React from "react";
import { getInitials } from "../../utils/helper";

const Profile = ({ userInfo, onLogout }) => {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-green-100 bg-white px-2 py-2 shadow-sm sm:px-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-100 text-sm font-semibold text-green-600">
          {getInitials(userInfo?.fullName)}
      </div>

      <span className="hidden max-w-28 truncate text-sm font-medium text-slate-700 sm:block">
        {userInfo?.fullName || "User"}
      </span>

      <button
        className="rounded-full bg-[#FFF7ED] px-3 py-1.5 text-xs font-medium text-[#B45309] transition hover:bg-[#FED7AA] hover:text-[#9A3412] sm:text-sm"
        onClick={onLogout}
      >
        Logout
      </button>
    </div>
  );
};

export default Profile;
