import { XCircle, RefreshCcw } from "lucide-react";
import "./ErrorMessage.scss";

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="error-message">
      <div className="error-content">
        <div className="error-icon">
          <XCircle size={24} />
        </div>

        <div className="error-text">
          <h3>Something went wrong</h3>
          <p>{message || "An unexpected error occurred. Please try again."}</p>

          {onRetry && (
            <button className="retry-button" onClick={onRetry}>
              <RefreshCcw size={16} />
              Try Again
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ErrorMessage;
