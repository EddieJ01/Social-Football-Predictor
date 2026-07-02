// src/components/TestLogin.tsx
import { useState } from "react";
import axios from "axios";

export function TestLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [tokenStatus, setTokenStatus] = useState("Not logged in");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault(); // Prevents the browser from reloading the page

    try {
      // ⚠️ Note: FastAPI OAuth2 by default expects form-data (x-www-form-urlencoded), 
      // where the email goes into a field called 'username'.
      const formData = new URLSearchParams();
      formData.append("username", email);
      formData.append("password", password);

      const response = await axios.post(
        "api/users/token", // Match your exact backend route prefix!
        formData,
        { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
      );

      // Save the JWT token securely in the browser
      const token = response.data.access_token;
      localStorage.setItem("token", token);
      
      setTokenStatus("✅ Logged in successfully!");
      alert("Token saved to localStorage!");
    } catch (error: any) {
      console.error(error);
      const errorMsg = error.response?.data?.detail || "Invalid credentials";
      setTokenStatus(`❌ Login Failed: ${errorMsg}`);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setTokenStatus("Not logged in");
  };

  return (
    <div style={{ padding: "20px", border: "1px dashed #ccc", margin: "20px 0", maxWidth: "400px" }}>
      <h3>Test Login Box</h3>
      <p><strong>Status:</strong> {tokenStatus}</p>

      <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <input 
          type="email" 
          placeholder="Email Address" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ padding: "8px" }}
        />
        <input 
          type="password" 
          placeholder="Password" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ padding: "8px" }}
        />
        <button type="submit" style={{ padding: "10px", background: "#3b82f6", color: "#fff", border: "none", cursor: "pointer" }}>
          Log In
        </button>
      </form>

      <button onClick={handleLogout} style={{ marginTop: "10px", padding: "5px", background: "#ef4444", color: "#fff", border: "none", cursor: "pointer" }}>
        Clear Token (Logout)
      </button>
    </div>
  );
}