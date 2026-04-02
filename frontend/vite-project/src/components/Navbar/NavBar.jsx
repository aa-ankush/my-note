import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import SearchBar from "../SearchBar/SearchBar";
import Profile from "../Cards/Profile";

const NavBar = ({ userInfo, onSearchNote, handleClearSearch }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const isAuthPage =
    location.pathname === "/login" || location.pathname === "/signup";
  const isHomePage = location.pathname === "/home";

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handleSearch = () => {
    const trimmedQuery = searchQuery.trim();

    if (!trimmedQuery || !onSearchNote) {
      return;
    }

    onSearchNote(trimmedQuery);
  };

  const onClear = () => {
    setSearchQuery("");
    handleClearSearch?.();
  };

  return (
    <header className="sticky top-0 z-20 border-b border-green-100 bg-white/85 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
        <div className="flex items-start justify-between gap-3 sm:hidden">
          <div className="min-w-0">
            <Link to={isHomePage ? "/home" : "/"} className="block">
              <h1 className="text-xl font-bold tracking-tight text-green-700">
                My Notes
              </h1>
            </Link>
            <p className="max-w-xs text-xs text-slate-500">
              Capture ideas, reminders, and plans in one place.
            </p>
          </div>

          {isAuthPage && (
            <Link
              to={location.pathname === "/login" ? "/signup" : "/login"}
              className="shrink-0 rounded-full border border-green-200 px-3 py-2 text-xs font-medium text-green-700 transition hover:border-green-300 hover:bg-green-50 sm:px-4 sm:text-sm"
            >
              {location.pathname === "/login" ? "Sign up" : "Login"}
            </Link>
          )}

          {isHomePage && <Profile userInfo={userInfo} onLogout={handleLogout} />}
        </div>

        <div className="hidden sm:flex sm:items-center sm:justify-between sm:gap-4">
          <div className="min-w-0">
            <Link to={isHomePage ? "/home" : "/"} className="block">
              <h1 className="text-2xl font-bold tracking-tight text-green-700">
                My Notes
              </h1>
            </Link>
            <p className="max-w-md text-sm text-slate-500">
              Capture ideas, reminders, and plans in one place.
            </p>
          </div>

          {isAuthPage && (
            <Link
              to={location.pathname === "/login" ? "/signup" : "/login"}
              className="shrink-0 rounded-full border border-green-200 px-4 py-2 text-sm font-medium text-green-700 transition hover:border-green-300 hover:bg-green-50"
            >
              {location.pathname === "/login" ? "Sign up" : "Login"}
            </Link>
          )}

          {isHomePage && (
            <div className="flex items-center gap-3">
              <SearchBar
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                handleSearch={handleSearch}
                onClearSearch={onClear}
              />
              <Profile userInfo={userInfo} onLogout={handleLogout} />
            </div>
          )}
        </div>

        {isHomePage && (
          <div className="mt-3 sm:hidden">
            <SearchBar
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              handleSearch={handleSearch}
              onClearSearch={onClear}
            />
          </div>
        )}
      </div>
    </header>
  );
};

export default NavBar;
