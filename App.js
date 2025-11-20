import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Login from "./Login";
import AddItem from "./AddItem";
import ItemList from "./ItemList";
import MyItems from "./MyItems";

function App() {
  const isLoggedIn = !!localStorage.getItem("userToken");

  const handleLogout = () => {
    localStorage.removeItem("userToken");
    localStorage.removeItem("username");
    window.location.reload();
  };

  return (
    <Router>
      <nav style={styles.navbar}>
        <Link to="/" style={styles.link}>Home</Link>
        {!isLoggedIn && <Link to="/login" style={styles.link}>Login/Register</Link>}
        {isLoggedIn && (
          <>
            <Link to="/add-item" style={styles.link}>Add Item</Link>
            <Link to="/my-items" style={styles.link}>My Items</Link>
            <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
          </>
        )}
      </nav>

      <Routes>
        <Route path="/" element={<ItemList />} />
        <Route path="/login" element={<Login />} />
        {isLoggedIn && <Route path="/add-item" element={<AddItem />} />}
        {isLoggedIn && <Route path="/my-items" element={<MyItems />} />}
      </Routes>
    </Router>
  );
}

export default App;

const styles = {
  navbar: { display: "flex", gap: "15px", padding: "10px 20px", backgroundColor: "#007bff", color: "#fff" },
  link: { color: "#fff", textDecoration: "none", fontWeight: "bold", padding: "8px 12px", borderRadius: "5px" },
  logoutBtn: { padding: "8px 12px", borderRadius: "5px", border: "none", backgroundColor: "#dc3545", color: "#fff", fontWeight: "bold", cursor: "pointer" },
};  