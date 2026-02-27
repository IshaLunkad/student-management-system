import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div
      style={{
        width: "240px",
        background: "linear-gradient(180deg,#6a5acd,#7b68ee)",
        color: "white",
        padding: "20px",
        minHeight: "100vh"
      }}
    >
      <h2 style={{ marginBottom: "30px" }}>Student</h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        
        <Link to="/" style={linkStyle}>Dashboard</Link>

        <Link to="/" style={linkStyle}>Student Records</Link>

        <Link to="/student/create" style={linkStyle}>Add Student</Link>

      </div>
    </div>
  );
}

const linkStyle = {
  color: "white",
  textDecoration: "none",
  padding: "10px",
  borderRadius: "8px",
  background: "rgba(255,255,255,0.1)"
};