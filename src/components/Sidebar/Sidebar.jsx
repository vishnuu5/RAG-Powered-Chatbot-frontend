import { useChat } from "../../context/ChatContext";
import { X, Plus, Trash2 } from "lucide-react";
import "./Sidebar.scss";

const Sidebar = ({ isOpen, onClose, onNewSession, sessionId }) => {
  const { sessionStats, clearSession } = useChat();

  const handleClearSession = async () => {
    if (
      window.confirm(
        "Are you sure you want to clear this chat session? This action cannot be undone."
      )
    ) {
      await clearSession();
      onClose();
    }
  };

  const handleNewSession = () => {
    onNewSession();
  };

  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}

      <aside className={`sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <h2>Chat Session</h2>
          <button className="close-button" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div className="sidebar-content">
          <div className="session-info">
            <h3>Current Session</h3>
            <div className="session-id">
              <span className="label">ID:</span>
              <span className="value">{sessionId?.substring(0, 8)}...</span>
            </div>

            {sessionStats && (
              <div className="session-stats">
                <div className="stat-item">
                  <span className="label">Messages:</span>
                  <span className="value">{sessionStats.messageCount}</span>
                </div>
                <div className="stat-item">
                  <span className="label">Your messages:</span>
                  <span className="value">{sessionStats.userMessages}</span>
                </div>
                <div className="stat-item">
                  <span className="label">AI responses:</span>
                  <span className="value">
                    {sessionStats.assistantMessages}
                  </span>
                </div>
                {sessionStats.firstMessage && (
                  <div className="stat-item">
                    <span className="label">Started:</span>
                    <span className="value">
                      {new Date(sessionStats.firstMessage).toLocaleString()}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="sidebar-actions">
            <button className="action-button primary" onClick={handleNewSession}>
              <Plus size={20} />
              New Session
            </button>

            <button className="action-button secondary" onClick={handleClearSession}>
              <Trash2 size={20} />
              Clear Session
            </button>
          </div>

          <div className="sidebar-info">
            <h3>About</h3>
            <p>
              This chatbot uses RAG (Retrieval-Augmented Generation) to answer
              questions about current news events. Ask me anything about recent
              news and I'll search through my knowledge base to provide
              accurate, up-to-date information.
            </p>

            <div className="features">
              <h4>Features:</h4>
              <ul>
                <li>Real-time news search</li>
                <li>AI-powered responses</li>
                <li>Source citations</li>
                <li>Session memory</li>
              </ul>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
