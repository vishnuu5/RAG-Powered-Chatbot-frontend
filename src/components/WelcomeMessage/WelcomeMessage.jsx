import { Sparkles, Search, FileText, MessageSquare } from "lucide-react";
import "./WelcomeMessage.scss";

const WelcomeMessage = () => {
  return (
    <div className="welcome-message">
      <div className="welcome-content">
        <div className="welcome-icon">
          <Sparkles size={48} />
        </div>

        <h2>Welcome to News Chatbot</h2>
        <p>
          I'm your AI-powered news assistant. I can help you find information
          about current events, breaking news, and trending topics from reliable
          news sources.
        </p>

        <div className="welcome-features">
          <div className="feature">
            <div className="feature-icon">
              <Search size={24} />
            </div>
            <div className="feature-content">
              <h3>Smart Search</h3>
              <p>
                Ask questions in natural language and get relevant news
                information
              </p>
            </div>
          </div>

          <div className="feature">
            <div className="feature-icon">
              <FileText size={24} />
            </div>
            <div className="feature-content">
              <h3>Source Citations</h3>
              <p>Get links to original articles and reliable news sources</p>
            </div>
          </div>

          <div className="feature">
            <div className="feature-icon">
              <MessageSquare size={24} />
            </div>
            <div className="feature-content">
              <h3>Conversational</h3>
              <p>Have natural conversations and ask follow-up questions</p>
            </div>
          </div>
        </div>

        <div className="welcome-examples">
          <h3>Try asking me:</h3>
          <ul>
            <li>"What's happening in technology news today?"</li>
            <li>"Tell me about recent climate change developments"</li>
            <li>"What are the latest political updates?"</li>
            <li>"Any breaking news in sports?"</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default WelcomeMessage;
