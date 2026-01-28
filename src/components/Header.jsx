import { useNavigate } from "react-router-dom";
import "./Header.css";

export default function Header() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <button
            className="logo-button"
            onClick={() => navigate("/pacientes")}
          >
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              className="logo"
            >
              <rect width="32" height="32" rx="6" fill="#20a39f" />
              <path
                d="M16 8L20 14H12Z"
                fill="white"
                stroke="white"
                strokeWidth="1"
              />
              <path
                d="M12 16H20V24H12Z"
                fill="white"
                stroke="white"
                strokeWidth="1"
              />
            </svg>
            <span className="logo-text">INDEXA</span>
          </button>
        </div>

        <nav className="header-nav">
          <button className="nav-item" onClick={() => navigate("/pacientes")}>
            Pacientes
          </button>
        </nav>

        <div className="header-right">
          <div className="user-info">
            <div className="user-avatar">
              {user.nome?.split(" ")[0]?.charAt(0) || "U"}
            </div>
            <div className="user-details">
              <div className="user-name">{user.nome || "Usuário"}</div>
              <div className="user-role">{user.especialidade || "Médico"}</div>
            </div>
          </div>
          <button className="logout-button" onClick={handleLogout}>
            Sair
          </button>
        </div>
      </div>
    </header>
  );
}
