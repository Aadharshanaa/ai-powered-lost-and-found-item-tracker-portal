import React, { useState } from "react";
import axios from "axios";

export default function AddItem() {
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Lost");
  const [image, setImage] = useState(null);
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", name);
    formData.append("location", location);
    formData.append("description", description);
    formData.append("category", category);
    if (image) formData.append("image", image);

    try {
      await axios.post("http://localhost:5000/api/items", formData, {
        headers: { Authorization: localStorage.getItem("userToken") },
      });
      setMsg("Item added successfully");
      setName(""); setLocation(""); setDescription(""); setCategory("Lost"); setImage(null);
    } catch (err) {
      setMsg(err.response?.data?.message || "Error occurred");
    }
  };

  return (
    <div
      style={{
        padding: "40px 20px",
        maxWidth: "500px",
        margin: "50px auto",
        backgroundColor: "#f8f9fa",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        fontFamily: "Arial, sans-serif"
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "25px", color: "#333" }}>Add Item</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        <input
          placeholder="Item Name"
          value={name}
          onChange={e => setName(e.target.value)}
          required
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            outline: "none",
            fontSize: "16px"
          }}
        />
        <input
          placeholder="Location"
          value={location}
          onChange={e => setLocation(e.target.value)}
          required
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            outline: "none",
            fontSize: "16px"
          }}
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
          required
          rows={4}
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            outline: "none",
            fontSize: "16px",
            resize: "none"
          }}
        />
        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            outline: "none",
            fontSize: "16px",
            backgroundColor: "#fff"
          }}
        >
          <option>Lost</option>
          <option>Found</option>
        </select>
        <input
          type="file"
          onChange={e => setImage(e.target.files[0])}
          style={{ fontSize: "14px" }}
        />
        <button
          type="submit"
          style={{
            padding: "12px",
            backgroundColor: "#007bff",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            cursor: "pointer",
            transition: "background-color 0.3s"
          }}
          onMouseEnter={e => (e.target.style.backgroundColor = "#0056b3")}
          onMouseLeave={e => (e.target.style.backgroundColor = "#007bff")}
        >
          Add Item
        </button>
      </form>
      {msg && (
        <p
          style={{
            textAlign: "center",
            marginTop: "20px",
            color: msg.includes("successfully") ? "green" : "red",
            fontWeight: "bold"
          }}
        >
          {msg}
        </p>
      )}
    </div>
  );
}
