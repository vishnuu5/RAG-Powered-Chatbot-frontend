import { useState, useRef, useEffect } from "react";
import { Send, Loader2 } from "lucide-react";
import "./MessageInput.scss";

const MessageInput = ({ value, onChange, onSend, disabled, placeholder }) => {
  const [isFocused, setIsFocused] = useState(false);
  const textareaRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (value.trim() && !disabled) {
      onSend(value.trim());
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleChange = (e) => {
    onChange(e.target.value);
    adjustTextareaHeight();
  };

  const adjustTextareaHeight = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = Math.min(textarea.scrollHeight, 120) + "px";
    }
  };

  useEffect(() => {
    adjustTextareaHeight();
  }, [value]);

  const suggestedQuestions = [
    "What's the latest news about technology?",
    "Tell me about recent political developments",
    "What are the current economic trends?",
    "Any breaking news today?",
  ];

  const handleSuggestionClick = (question) => {
    onChange(question);
    textareaRef.current?.focus();
  };

  return (
    <div className="message-input-container">
      {value === "" && !isFocused && (
        <div className="suggested-questions">
          <p className="suggestions-title">Try asking:</p>
          <div className="suggestions-list">
            {suggestedQuestions.map((question, index) => (
              <button
                key={index}
                className="suggestion-button"
                onClick={() => handleSuggestionClick(question)}
                disabled={disabled}
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="message-input-form">
        <div
          className={`input-wrapper ${isFocused ? "focused" : ""} ${
            disabled ? "disabled" : ""
          }`}
        >
          <textarea
            ref={textareaRef}
            value={value}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={placeholder}
            disabled={disabled}
            rows={1}
            className="message-textarea"
          />

          <button
            type="submit"
            disabled={!value.trim() || disabled}
            className="send-button"
            aria-label="Send message"
          >
            {disabled ? (
              <div className="loading-spinner">
                <Loader2 size={20} className="spin" />
              </div>
            ) : (
              <Send size={20} />
            )}
          </button>
        </div>

        <div className="input-footer">
          <span className="input-hint">
            Press Enter to send, Shift+Enter for new line
          </span>
        </div>
      </form>
    </div>
  );
};

export default MessageInput;
