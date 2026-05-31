import React, { useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function AddItem() {
const navigate = useNavigate();

const [form, setForm] = useState({
itemName: "",
category: "",
quantity: "",
unit: "",
minStock: "",
expiryDate: "",
});

const handleSubmit = async (e) => {
e.preventDefault();


try {
  await API.post("/items", form);

  alert("Item Added Successfully");

  navigate("/inventory");
} catch (error) {
  alert(
    error?.response?.data?.message ||
    "Failed To Add Item"
  );
}


};

return (
<> <Navbar />

  <div className="form-container">
    <div className="form-card">

      <h1>Add Grocery Item</h1>

      <form onSubmit={handleSubmit}>

        <input
          placeholder="Item Name"
          onChange={(e) =>
            setForm({
              ...form,
              itemName: e.target.value,
            })
          }
        />

        <input
          placeholder="Category"
          onChange={(e) =>
            setForm({
              ...form,
              category: e.target.value,
            })
          }
        />

        <input
          type="number"
          placeholder="Quantity"
          onChange={(e) =>
            setForm({
              ...form,
              quantity: e.target.value,
            })
          }
        />

        <input
          placeholder="Unit"
          onChange={(e) =>
            setForm({
              ...form,
              unit: e.target.value,
            })
          }
        />

        <input
          type="number"
          placeholder="Min Stock"
          onChange={(e) =>
            setForm({
              ...form,
              minStock: e.target.value,
            })
          }
        />

        <input
          type="date"
          onChange={(e) =>
            setForm({
              ...form,
              expiryDate: e.target.value,
            })
          }
        />

        <button type="submit">
          Add Item
        </button>

      </form>

    </div>
  </div>
</>


);
}

export default AddItem;
