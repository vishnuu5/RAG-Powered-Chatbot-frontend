import { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import ChatInterface from "./components/ChatInterface/ChatInterface";
import Header from "./components/Header/Header";
import Sidebar from "./components/Sidebar/Sidebar";
import { ChatProvider } from "./context/ChatContext";
import { SocketProvider } from "./context/SocketContext";
import "./styles/App.scss";

function App() {
  const [sessionId, setSessionId] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("darkMode");
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    // Create or restore session
    const savedSessionId = localStorage.getItem("currentSessionId");
    if (savedSessionId) {
      setSessionId(savedSessionId);
    } else {
      const newSessionId = uuidv4();
      setSessionId(newSessionId);
      localStorage.setItem("currentSessionId", newSessionId);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
    document.documentElement.setAttribute(
      "data-theme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  const handleNewSession = () => {
    const newSessionId = uuidv4();
    setSessionId(newSessionId);
    localStorage.setItem("currentSessionId", newSessionId);
    setSidebarOpen(false);
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  if (!sessionId) {
    return (
      <div className="app-loading">
        <div className="loading-spinner"></div>
        <p>Initializing chat session...</p>
      </div>
    );
  }

  return (
    <SocketProvider sessionId={sessionId}>
      <ChatProvider sessionId={sessionId}>
        <div className={`app ${darkMode ? "dark-mode" : ""}`}>
          <Header
            onToggleSidebar={toggleSidebar}
            onToggleDarkMode={toggleDarkMode}
            darkMode={darkMode}
          />

          <div className="app-body">
            <Sidebar
              isOpen={sidebarOpen}
              onClose={() => setSidebarOpen(false)}
              onNewSession={handleNewSession}
              sessionId={sessionId}
            />

            <main className="main-content">
              <ChatInterface sessionId={sessionId} />
            </main>
          </div>
        </div>
      </ChatProvider>
    </SocketProvider>
  );
}

export default App;
