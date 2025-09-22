import React, { useState, useEffect } from "react";
import { getAllItems, createItem, updateItem, deleteItem } from "../services/itemService.jsx";

export default function ItemManager() {
  const [items, setItems] = useState([]);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({ name: "", description: "", price: "" });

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

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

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

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({ name: item.name, description: item.description, price: item.price });
  };

  const handleDelete = async (id) => {
    try {
      await deleteItem(id);
      fetchItems();
    } catch (err) {
      console.error("Error deleting item:", err);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        padding: "50px 20px",
        backgroundColor: "#f4f6f8",
      }}
    >
      <div style={{ width: "100%", maxWidth: "1200px" }}>
        <h1 style={{ textAlign: "center", color: "#2c3e50", marginBottom: "40px" }}>
          Inventory Manager
        </h1>

        {/* Form */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "15px",
            justifyContent: "center",
            marginBottom: "40px",
          }}
        >
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            style={{
              flex: "1 1 250px",
              padding: "12px",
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
              flex: "2 1 400px",
              padding: "12px",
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
              flex: "1 1 150px",
              padding: "12px",
              borderRadius: "5px",
              border: "1px solid #ccc",
            }}
          />
          <button
            onClick={handleSave}
            style={{
              flex: "1 1 150px",
              padding: "12px",
              backgroundColor: editingItem ? "#2980b9" : "#27ae60",
              color: "#fff",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            {editingItem ? "Update" : "Save"}
          </button>
        </div>

        {/* Items Table */}
        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "center" }}>
          <thead>
            <tr style={{ backgroundColor: "#2980b9", color: "white" }}>
              <th style={{ padding: "12px", border: "1px solid #ddd" }}>Name</th>
              <th style={{ padding: "12px", border: "1px solid #ddd" }}>Description</th>
              <th style={{ padding: "12px", border: "1px solid #ddd" }}>Price</th>
              <th style={{ padding: "12px", border: "1px solid #ddd" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td style={{ padding: "12px", border: "1px solid #ddd" }}>{item.name}</td>
                <td style={{ padding: "12px", border: "1px solid #ddd" }}>{item.description}</td>
                <td style={{ padding: "12px", border: "1px solid #ddd" }}>{item.price}</td>
                <td
                  style={{
                    padding: "12px",
                    border: "1px solid #ddd",
                    display: "flex",
                    justifyContent: "center",
                    gap: "10px",
                  }}
                >
                  <button
                    onClick={() => handleEdit(item)}
                    style={{
                      padding: "6px 12px",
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
                      padding: "6px 12px",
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
    </div>
  );
}
