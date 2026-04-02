import React, { useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";

const Password = ({ value, onChange, placeholder }) => {
  const [isShowPassword, setIsShowPassword] = useState(false);

  const toggleShowPassword = () => {
    setIsShowPassword((prev) => !prev);
  };

  return (
    <div
      className="flex items-center rounded-lg border px-3 py-2.5 transition-all duration-200 sm:px-4"
      style={{
        borderColor: "hsl(142, 71%, 45%)",
        backgroundColor: "hsl(142, 71%, 96%)",
      }}
    >
      <input
        type={isShowPassword ? "text" : "password"}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-gray-400 sm:text-base"
      />

      <button
        type="button"
        onClick={toggleShowPassword}
        className="ml-2 inline-flex h-9 w-9 items-center justify-center rounded-full focus:outline-none"
        aria-label={isShowPassword ? "Hide password" : "Show password"}
      >
        {isShowPassword ? (
          <FaRegEyeSlash
            size={20}
            className="text-gray-600 hover:text-green-600 transition-colors duration-200 cursor-pointer"
          />
        ) : (
          <FaRegEye
            size={20}
            className="text-gray-600 hover:text-green-600 transition-colors duration-200 cursor-pointer"
          />
        )}
      </button>
    </div>
  );
};

export default Password;
