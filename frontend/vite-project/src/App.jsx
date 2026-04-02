import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import SignUp from "./pages/SignUp/SignUp";
import Login from "./pages/Login/Login";
import Home from "./pages/Home/Home";

const hasToken = () => Boolean(localStorage.getItem("token"));

const ProtectedRoute = ({ children }) => {
  return hasToken() ? children : <Navigate to="/login" replace />;
};

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        <Route
          path="/"
          element={<Navigate to={hasToken() ? "/home" : "/login"} replace />}
        />
        <Route
          path="*"
          element={<Navigate to={hasToken() ? "/home" : "/login"} replace />}
        />
      </Routes>
    </Router>
  );
};

export default App;
