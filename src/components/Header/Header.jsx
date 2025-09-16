import { Menu, Sun, Moon } from "lucide-react";
import "./Header.scss";

const Header = ({ onToggleSidebar, onToggleDarkMode, darkMode }) => {
  return (
    <header className="header">
      <div className="header-left">
        <button
          className="sidebar-toggle"
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
        >
          <Menu size={24} />
        </button>

        <div className="header-title">
          <h1>News Chatbot</h1>
          <span className="subtitle">AI-Powered News Assistant</span>
        </div>
      </div>

      <div className="header-right">
        <button
          className="theme-toggle"
          onClick={onToggleDarkMode}
          aria-label={`Switch to ${darkMode ? "light" : "dark"} mode`}
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <div className="status-indicator">
          <div className="status-dot online"></div>
          <span>Online</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
