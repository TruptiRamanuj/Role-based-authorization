import { useNavigate } from "react-router-dom";

export default function Student() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="auth-page">
      <div className="auth-card" style={{ textAlign: "center" }}>
        <h2>Student Dashboard</h2>

        <p style={{ marginBottom: "24px", fontSize: "15px" }}>
          Welcome to Student Panel{user.name ? `, ${user.name}` : ""}
        </p>

        <button onClick={handleLogout} className="auth-btn">
          Logout
        </button>
      </div>
    </div>
  );
}