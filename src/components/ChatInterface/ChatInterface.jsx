import { useState, useRef, useEffect } from "react";
import { useChat } from "../../context/ChatContext";
import MessageList from "../MessageList/MessageList";
import MessageInput from "../MessageInput/MessageInput";
import LoadingIndicator from "../LoadingIndicator/LoadingIndicator";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import WelcomeMessage from "../WelcomeMessage/WelcomeMessage";
import "./ChatInterface.scss";

const ChatInterface = ({ sessionId }) => {
  const { messages, loading, error, sendMessage } = useChat();
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (message) => {
    if (!message.trim()) return;

    setInputValue("");
    await sendMessage(message);
  };

  const handleInputChange = (value) => {
    setInputValue(value);
  };

  return (
    <div className="chat-interface">
      <div className="chat-messages">
        {messages.length === 0 && !loading ? (
          <WelcomeMessage />
        ) : (
          <MessageList messages={messages} />
        )}

        {loading && <LoadingIndicator />}
        {error && <ErrorMessage message={error} />}

        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-container">
        <MessageInput
          value={inputValue}
          onChange={handleInputChange}
          onSend={handleSendMessage}
          disabled={loading}
          placeholder="Ask me about current news events..."
        />
      </div>
    </div>
  );
};

export default ChatInterface;
