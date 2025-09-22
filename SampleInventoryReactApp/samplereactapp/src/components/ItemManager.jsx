import React, { useState, useEffect } from "react";
import {
  getAllItems,
  createItem,
  updateItem,
  deleteItem,
} from "../services/itemService.jsx";

export default function ItemManager() {
  const [items, setItems] = useState([]);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({ name: "", description: "", price: "" });

  // Fetch all items
  const fetchItems = async () => {
    try {
      const data = await getAllItems();
      setItems(data);
    } catch (err) {
      console.error("Error fetching items:", err);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Save or update item
  const handleSave = async () => {
    if (!formData.name || !formData.description || !formData.price) {
      alert("All fields are required");
      return;
    }

    const payload = { ...formData, price: Number(formData.price) };

    try {
      if (editingItem) {
        await updateItem(editingItem.id, payload);
        setEditingItem(null);
      } else {
        await createItem(payload);
      }
      setFormData({ name: "", description: "", price: "" });
      fetchItems();
    } catch (err) {
      console.error("Error saving item:", err);
    }
  };

  // Edit item
  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      description: item.description,
      price: item.price,
    });
  };

  // Delete item
  const handleDelete = async (id) => {
    try {
      await deleteItem(id);
      fetchItems();
    } catch (err) {
      console.error("Error deleting item:", err);
    }
  };

  return (
    <div style={{ maxWidth: "900px", margin: "40px auto", fontFamily: "Arial" }}>
      <h1 style={{ textAlign: "center", color: "#2c3e50", marginBottom: "30px" }}>
        Inventory Manager
      </h1>

      {/* Form */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        />
        <input
          type="text"
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          style={{
            flex: 2,
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        />
        <button
          onClick={handleSave}
          style={{
            padding: "10px 20px",
            backgroundColor: editingItem ? "#2980b9" : "#27ae60",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          {editingItem ? "Update" : "Save"}
        </button>
      </div>

      {/* Items Table */}
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ backgroundColor: "#2980b9", color: "white" }}>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Name</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Description</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Price</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>{item.name}</td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>{item.description}</td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>{item.price}</td>
              <td style={{ padding: "10px", border: "1px solid #ddd", display: "flex", gap: "10px" }}>
                <button
                  onClick={() => handleEdit(item)}
                  style={{
                    padding: "5px 10px",
                    backgroundColor: "#f39c12",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                  }}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  style={{
                    padding: "5px 10px",
                    backgroundColor: "#c0392b",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
