import ReactMarkdown from "react-markdown";
import { User, Sparkles } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import SourcesList from "../SourcesList/SourcesList";
import "./Message.scss";

const Message = ({ message }) => {
  const { role, content, timestamp, sources, loading, error } = message;

  const formatTime = (timestamp) => {
    try {
      return formatDistanceToNow(new Date(timestamp), { addSuffix: true });
    } catch {
      return "Just now";
    }
  };

  return (
    <div
      className={`message ${role} ${loading ? "loading" : ""} ${
        error ? "error" : ""
      }`}
    >
      <div className="message-avatar">
        {role === "user" ? <User size={24} /> : <Sparkles size={24} />}
      </div>

      <div className="message-content">
        <div className="message-header">
          <span className="message-role">
            {role === "user" ? "You" : "AI Assistant"}
          </span>
          <span className="message-time">{formatTime(timestamp)}</span>
        </div>

        <div className="message-body">
          {loading ? (
            <div className="typing-indicator">
              <div className="typing-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <span className="typing-text">AI is thinking...</span>
            </div>
          ) : (
            <div className="message-text">
              <ReactMarkdown
                components={{
                  p: ({ children }) => <p>{children}</p>,
                  strong: ({ children }) => <strong>{children}</strong>,
                  em: ({ children }) => <em>{children}</em>,
                  code: ({ children }) => <code>{children}</code>,
                  ul: ({ children }) => <ul>{children}</ul>,
                  ol: ({ children }) => <ol>{children}</ol>,
                  li: ({ children }) => <li>{children}</li>,
                }}
              >
                {content}
              </ReactMarkdown>
            </div>
          )}

          {sources && sources.length > 0 && <SourcesList sources={sources} />}
        </div>
      </div>
    </div>
  );
};

export default Message;
