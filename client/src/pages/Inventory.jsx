import React,
{
  useEffect,
  useState
}
from "react";

import {
  useNavigate
}
from "react-router-dom";

import API from "../services/api";
import Navbar from "../components/Navbar";

function Inventory() {

  const navigate =
    useNavigate();

  const [items, setItems] =
    useState([]);

  const [search, setSearch] =
    useState("");

  useEffect(() => {

    fetchItems();

  }, []);

  const fetchItems =
    async () => {

      try {

        const res =
          await API.get("/items");

        setItems(
          res.data
        );

      } catch (error) {

        console.log(error);

      }

    };

  const deleteItem =
    async (id) => {

      const confirmDelete =
        window.confirm(
          "Delete this item?"
        );

      if (!confirmDelete)
        return;

      try {

        await API.delete(
          `/items/${id}`
        );

        fetchItems();

      } catch (error) {

        console.log(error);

      }

    };

  return (

    <>
      <Navbar />

      <div className="dashboard">

        <h1>
          Inventory Items
        </h1>

        <input
          type="text"
          placeholder="Search Item..."
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
          style={{
            padding: "10px",
            width: "300px",
            marginBottom: "20px"
          }}
        />

        <table
          className="inventory-table"
        >

          <thead>

            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Quantity</th>
              <th>Unit</th>
              <th>Action</th>
            </tr>

          </thead>

          <tbody>

            {items
              .filter(item =>
                item.itemName
                  .toLowerCase()
                  .includes(
                    search.toLowerCase()
                  )
              )
              .map(item => (

                <tr
                  key={item._id}
                  style={{
                    background:
                      item.isLowStock
                        ? "#fee2e2"
                        : "white"
                  }}
                >

                  <td>
                    {item.itemName}
                  </td>

                  <td>
                    {item.category}
                  </td>

                  <td>
                    {item.quantity}
                  </td>

                  <td>
                    {item.unit}
                  </td>

                  <td>
  <div className="action-buttons">

    <button
      className="edit-btn"
      onClick={() =>
        navigate(`/edit/${item._id}`)
      }
    >
      Edit
    </button>

    <button
      className="delete-btn"
      onClick={() =>
        deleteItem(item._id)
      }
    >
      Delete
    </button>

  </div>
</td>

                </tr>

              ))}

          </tbody>

        </table>

      </div>

    </>

  );

}

export default Inventory;