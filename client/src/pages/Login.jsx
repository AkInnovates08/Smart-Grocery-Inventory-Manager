import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {
const navigate = useNavigate();

const [form, setForm] = useState({
email: "",
password: "",
});

const handleSubmit = async (e) => {
e.preventDefault();

try {
  const res = await API.post(
    "/auth/login",
    form
  );

  localStorage.setItem(
    "token",
    res.data.token
  );

  alert("Login Successful");

  navigate("/dashboard");

} catch (error) {

  console.log(
    "Login Error:",
    error
  );

  alert(
    error?.response?.data?.message ||
    error.message ||
    "Login Failed"
  );
}


};

return ( <div className="auth-container"> <div className="auth-card">


    
  <h1>Smart Grocery</h1>

  <p
    style={{
      textAlign: "center",
      marginBottom: "20px",
      color: "#64748b"
    }}
  >
    Inventory Management System
  </p>


    <form onSubmit={handleSubmit}>

      <input
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={(e) =>
          setForm({
            ...form,
            email: e.target.value,
          })
        }
      />

      <input
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={(e) =>
          setForm({
            ...form,
            password: e.target.value,
          })
        }
      />

      <button type="submit">
        Login
      </button>

    </form>

    <div className="link-btn">
      <Link to="/register">
        Create New Account
      </Link>
    </div>

  </div>
</div>


);
}

export default Login;
