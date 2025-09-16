import { Sparkles } from "lucide-react";
import "./LoadingIndicator.scss";

const LoadingIndicator = () => {
  return (
    <div className="loading-indicator">
      <div className="loading-content">
        <div className="loading-avatar">
          <Sparkles size={24} />
        </div>

        <div className="loading-message">
          <div className="loading-text">
            <span>AI is searching news sources</span>
            <div className="loading-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingIndicator;
