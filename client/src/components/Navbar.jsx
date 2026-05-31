import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {

const navigate = useNavigate();

const handleLogout = () => {


localStorage.removeItem("token");

navigate("/");


};

return (


<nav className="navbar">

  <div className="logo">
    Smart Grocery Inventory Manager
  </div>

  <div className="nav-links">

    <Link to="/dashboard">
      Dashboard
    </Link>

    <Link to="/inventory">
      Inventory
    </Link>

    <Link to="/add-item">
      Add Item
    </Link>

    <button
      className="logout-btn"
      onClick={handleLogout}
    >
      Logout
    </button>

  </div>

</nav>


);

}

export default Navbar;
