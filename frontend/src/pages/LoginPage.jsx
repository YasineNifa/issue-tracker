// src/pages/LoginPage.js
import React, { useContext } from "react";
import AuthContext from "../context/AuthContext.jsx";
import { useNavigate, Link } from "react-router-dom";

const LoginPage = () => {
  const { loginUser, user } = useContext(AuthContext);
  const navigate = useNavigate();

  if (user) {
    navigate("/");
  }

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={loginUser}>
        <input type="text" name="username" placeholder="Enter Username" />
        <input type="password" name="password" placeholder="Enter Password" />
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default LoginPage;
