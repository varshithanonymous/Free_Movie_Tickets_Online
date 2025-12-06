'use client';

import { useState } from 'react';

export default function LoginRegisterPage() {
  const [isLogin, setIsLogin] = useState(true);

  const toggleForm = () => {
    setIsLogin(!isLogin);
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h2>{isLogin ? "Login" : "Register"}</h2>
      <form>
        <input type="email" placeholder="Email" required style={{ margin: "10px", padding: "10px" }} />
        <input type="password" placeholder="Password" required style={{ margin: "10px", padding: "10px" }} />
        <button type="submit" style={{ backgroundColor: "#FF5733", color: "#FFF", padding: "10px 20px", border: "none", borderRadius: "5px" }}>
          {isLogin ? "Login" : "Register"}
        </button>
      </form>
      <button onClick={toggleForm} style={{ marginTop: "10px", backgroundColor: "#2E4053", color: "#FFF", padding: "10px 20px", border: "none", borderRadius: "5px" }}>
        Switch to {isLogin ? "Register" : "Login"}
      </button>
    </div>
  );
}