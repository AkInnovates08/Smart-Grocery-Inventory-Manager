import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function Register() {
const navigate = useNavigate();

const [form, setForm] = useState({
name: "",
email: "",
password: "",
});

const handleSubmit = async (e) => {
e.preventDefault();


try {

  const res = await API.post(
    "/auth/register",
    form
  );

  console.log(
    "Register Success:",
    res.data
  );

  alert(
    "Registration Successful"
  );

  navigate("/");

} catch (error) {

  console.log(
    "Register Error:",
    error
  );

  alert(
    error?.response?.data?.message ||
    error.message ||
    "Registration Failed"
  );
}


};

return ( <div className="auth-container"> <div className="auth-card">


    
  <h1>Create Account</h1>

  <p
    style={{
      textAlign: "center",
      marginBottom: "20px",
      color: "#64748b"
    }}
  >
    Smart Grocery Inventory Manager
  </p>


    <form onSubmit={handleSubmit}>

      <input
        type="text"
        placeholder="Name"
        value={form.name}
        onChange={(e) =>
          setForm({
            ...form,
            name: e.target.value,
          })
        }
      />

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
        Register
      </button>

    </form>

    <div className="link-btn">
      <Link to="/">
        Back To Login
      </Link>
    </div>

  </div>
</div>


);
}

export default Register;
