import React, { useState } from "react";
import axios from "axios";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [isRegister, setIsRegister] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isRegister) {
        await axios.post("http://localhost:5000/api/auth/register", { username, password, email });
        setMsg("Registered successfully! You can now login.");
        setIsRegister(false);
        setUsername("");
        setPassword("");
        setEmail("");
      } else {
        const res = await axios.post("http://localhost:5000/api/auth/login", { username, password });
        localStorage.setItem("userToken", res.data.token);
        localStorage.setItem("username", res.data.username);
        window.location.reload();
      }
    } catch (err) {
      setMsg(err.response?.data?.message || "Error occurred");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.formBox}>
        <h2>{isRegister ? "Register" : "Login"}</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} style={styles.input} required />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} style={styles.input} required />
          {isRegister && (
            <input type="email" placeholder="Email (optional)" value={email} onChange={(e) => setEmail(e.target.value)} style={styles.input} />
          )}
          <button type="submit" style={styles.button}>{isRegister ? "Register" : "Login"}</button>
        </form>
        <p style={{ color: "red" }}>{msg}</p>
        <p>
          {isRegister ? "Already have an account?" : "Don't have an account?"}{" "}
          <button onClick={() => { setIsRegister(!isRegister); setUsername(""); setPassword(""); setEmail(""); setMsg(""); }} style={styles.toggleBtn}>
            {isRegister ? "Login" : "Register"}
          </button>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    backgroundImage: "url('https://images.unsplash.com/photo-1612831667922-0c1479e4314e')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  formBox: {
    backgroundColor: "rgba(255,255,255,0.9)",
    padding: "30px",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.3)",
    textAlign: "center",
    width: "300px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  input: {
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "10px",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "#007bff",
    color: "white",
    cursor: "pointer",
  },
  toggleBtn: {
    background: "none",
    border: "none",
    color: "#007bff",
    cursor: "pointer",
    textDecoration: "underline",
    padding: "0",
    fontSize: "1em",
  },
}; 