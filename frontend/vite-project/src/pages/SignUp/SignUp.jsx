import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar/NavBar";
import Password from "../../components/Input/Password";
import { validateEmail } from "../../utils/helper";
import axiosInstance from "../../utils/axiosinstance";
import imgRight from "../../assets/ideogram-v3.0_Minimal_modern_logo_design_featuring_a_clean_white_notepad_icon_with_rounded_cor-0.jpg";

const SignUp = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [fullname, setFullname] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError("");

    if (!fullname.trim()) {
      setError("Full name is required");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }

    if (!password) {
      setError("Please enter a password");
      return;
    }
    setError("");
    setIsLoading(true);

    try {
      const response = await axiosInstance.post("/create-account", {
        fullName: fullname.trim(),
        email: email,
        password: password,
      });

      if (response.data && response.data.accessToken) {
        localStorage.setItem("token", response.data.accessToken);
        navigate("/home");
      }
    } catch (error) {
      if (!error.response) {
        setError("Cannot connect to the server. Please make sure the backend is running.");
      } else if (error.response?.data?.message) {
        setError(error.response.data.message);
      } else if (error.message) {
        setError(error.message);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />

      <div className="flex flex-grow overflow-hidden">
        {/* Left Side: Form */}
        <div className="flex w-full items-center justify-center bg-[#DCFCE7] px-4 py-6 sm:px-6 sm:py-12 lg:w-1/2 lg:py-16">
          <div className="w-full max-w-md">
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-xl sm:p-8 md:p-10">
              <form onSubmit={handleSignUp} className="space-y-5 sm:space-y-6">
                <div className="mb-6 text-center sm:mb-8">
                  <h4 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1E293B] mb-2">
                    Sign Up
                  </h4>
                  <p className="text-sm sm:text-base text-gray-600">
                    Create your account to get started
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <input
                      type="text"
                      placeholder="Full Name"
                      className="w-full rounded-lg border-2 border-gray-200 px-4 py-3 text-sm transition-all duration-200 focus:border-[#16A34A] focus:outline-none focus:ring-2 focus:ring-[#16A34A] focus:ring-opacity-20 sm:text-base"
                      value={fullname}
                      onChange={(e) => setFullname(e.target.value)} // Fixed: onChange
                      aria-label="Full name"
                    />
                  </div>

                  <div>
                    <input
                      type="text"
                      placeholder="Email"
                      className="w-full rounded-lg border-2 border-gray-200 px-4 py-3 text-sm transition-all duration-200 focus:border-[#16A34A] focus:outline-none focus:ring-2 focus:ring-[#16A34A] focus:ring-opacity-20 sm:text-base"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)} // Fixed: onChange
                      aria-label="Email"
                    />
                  </div>

                  <div>
                    <Password
                      value={password}
                      onChange={(e) => setPassword(e.target.value)} // Fixed: onChange
                    />
                  </div>
                </div>

                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                    <p className="text-red-600 text-sm">{error}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex w-full items-center justify-center rounded-lg bg-[#16A34A] px-4 py-3 text-sm font-semibold text-white transition-all duration-200 hover:scale-[1.01] hover:bg-[#15803D] hover:shadow-lg disabled:cursor-not-allowed disabled:bg-gray-400 sm:py-3.5 sm:text-base"
                >
                  {isLoading ? (
                    <span className="inline-flex items-center text-center">
                      <svg
                        className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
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
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Creating account...
                    </span>
                  ) : (
                    "Sign Up"
                  )}
                </button>

                <div className="text-center text-sm sm:text-base">
                  Already have an account?{" "}
                  <Link
                    to="/login"
                    className="font-semibold text-[#16A34A] hover:text-[#B45309] transition-colors duration-200 underline"
                  >
                    Login here
                  </Link>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Right Side: Visual section */}
        <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
          <img
            src={imgRight}
            alt="Login illustration"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#DCFCE7] opacity-60"></div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
