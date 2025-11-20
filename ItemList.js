import React, { useState, useEffect } from "react";
import axios from "axios";

export default function ItemList() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState("All");

  // Fetch all items from backend
  useEffect(() => {
    axios.get("http://localhost:5000/api/items")
      .then((res) => setItems(res.data))
      .catch((err) => console.error(err));
  }, []);

  // Mark Lost item as Found (only creator)
  const markAsFound = async (id) => {
    try {
      await axios.patch(
        `http://localhost:5000/api/items/${id}/status`,
        { status: "Found" },
        { headers: { Authorization: localStorage.getItem("userToken") } }
      );
      setItems(items.map(item => item._id === id ? { ...item, status: "Found" } : item));
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update status");
    }
  };

  // Filter items based on category
  const filteredItems = items.filter(item =>
    filter === "All" ? true : item.category === filter
  );

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Lost & Found Items</h2>

      {/* Filter buttons */}
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <button onClick={() => setFilter("All")} style={styles.filterBtn}>All</button>
        <button onClick={() => setFilter("Lost")} style={styles.filterBtn}>Lost</button>
        <button onClick={() => setFilter("Found")} style={styles.filterBtn}>Found</button>
      </div>

      {/* Show message if no items */}
      {filteredItems.length === 0 && <p style={{textAlign: "center", color:"#fff"}}>No items found.</p>}

      {/* Item grid */}
      <div style={styles.grid}>
        {filteredItems.map((item) => (
          <div 
            key={item._id} 
            style={styles.card} 
            onMouseEnter={e => e.currentTarget.style.transform="scale(1.03)"} 
            onMouseLeave={e => e.currentTarget.style.transform="scale(1)"}
          >
            {item.image && (
              <img
                src={`http://localhost:5000/uploads/${item.image}`}
                alt={item.name}
                style={styles.image}
              />
            )}
            <h3>{item.name}</h3>
            <p><b>Location:</b> {item.location}</p>
            <p>{item.description}</p>
            <p><b>Category:</b> {item.category}</p>
            {item.category === "Lost" && (
              <>
                <p><b>Status:</b> {item.status}</p>
                {localStorage.getItem("username") === item.createdBy && item.status === "Pending" && (
                  <button style={styles.statusBtn} onClick={() => markAsFound(item._id)}>Mark as Found</button>
                )}
              </>
            )}
            <p><i>Added by: {item.createdBy}</i></p>
          </div>
        ))}
      </div>
    </div>
  );
}

// Styles
const styles = {
  container: {
    minHeight: "100vh",
    padding: "20px",
    backgroundImage:
      "url('https://www.google.com/url?sa=i&url=https%3A%2F%2Fstock.adobe.com%2Fsearch%3Fk%3Dlost%2Bitems&psig=AOvVaw1bC_NAqwYP90-GDXdUfczn&ust=1763398252593000&source=images&cd=vfe&opi=89978449&ved=0CBIQjRxqFwoTCPiG68SQ95ADFQAAAAAdAAAAABAU')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    color: "#333",
  },
  heading: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#fff",
    textShadow: "2px 2px 4px #000",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
  },
  card: {
    backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: "10px",
    padding: "15px",
    boxShadow: "0 0 10px rgba(0,0,0,0.3)",
    textAlign: "center",
    transition: "transform 0.2s",
  },
  image: {
    width: "100%",
    height: "150px",
    objectFit: "cover",
    borderRadius: "10px",
    marginBottom: "10px",
  },
  filterBtn: {
    padding: "8px 12px",
    margin: "0 5px",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "#007bff",
    color: "#fff",
    cursor: "pointer",
  },
  statusBtn: {
    padding: "6px 10px",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "#28a745",
    color: "#fff",
    cursor: "pointer",
    marginTop: "5px",
  },
}; 