import React, { useState, useEffect } from "react";
import axios from "axios";

export default function MyItems() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/items/my-items", {
        headers: { Authorization: localStorage.getItem("userToken") },
      })
      .then((res) => setItems(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>My Items</h2>
      {items.length === 0 ? (
        <p style={styles.emptyMsg}>You haven't added any items yet.</p>
      ) : (
        <div style={styles.grid}>
          {items.map((item) => (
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
              {item.category === "Lost" && <p><b>Status:</b> {item.status}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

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
  emptyMsg: {
    textAlign: "center",
    color: "#fff",
    fontSize: "1.2em",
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
};