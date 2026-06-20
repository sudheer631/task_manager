import { NavLink } from "react-router-dom";
import DarkModeToggle from "./DarkModeToggle";

export default function Navbar({ theme, onToggleTheme }) {
  return (
    <header className="navbar">
      <div className="brand">
        <span className="brand-mark mono">#TM</span>
        <span className="brand-name">Ticket</span>
      </div>

      <nav className="nav-controls">
        <NavLink
          to="/"
          className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/add"
          className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
        >
          Add Task
        </NavLink>
        <DarkModeToggle theme={theme} onToggle={onToggleTheme} />
      </nav>
    </header>
  );
}
