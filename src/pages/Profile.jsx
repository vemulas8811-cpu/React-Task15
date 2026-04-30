import  { useState } from "react";
import useAuth from "../hooks/useAuth";
import "../styles/Profile.css";

const Profile = () => {
  const { user, login, logout } = useAuth();

  const [name, setName] = useState("");

  const handleLogin = () => {
    if (name.trim() !== "") {
      login(name);
      setName("");
    }
  };

  return (
    <div className="profile-container">
      <h1>Profile</h1>

      {user ? (
        // Logged In View
        <div className="profile-box">
          <h2>Welcome, {user.name} 👋</h2>
          <button onClick={logout} className="logout-btn">
            Logout
          </button>
        </div>
      ) : (
        // Login View
        <div className="login-box">
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <button onClick={handleLogin} className="login-btn">
            Login
          </button>
        </div>
      )}
    </div>
  );
};

export default Profile;