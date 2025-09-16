import { useState } from "react";
import { ExternalLink } from "lucide-react";
import "./SourcesList.scss";

const SourcesList = ({ sources }) => {
  const [expanded, setExpanded] = useState(false);

  if (!sources || sources.length === 0) {
    return null;
  }

  const displaySources = expanded ? sources : sources.slice(0, 2);

  return (
    <div className="sources-list">
      <div className="sources-header">
        <h4>Sources</h4>
        {sources.length > 2 && (
          <button
            className="expand-button"
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? "Show less" : `Show all ${sources.length}`}
          </button>
        )}
      </div>

      <div className="sources-items">
        {displaySources.map((source, index) => (
          <div key={index} className="source-item">
            <div className="source-header">
              <h5 className="source-title">{source.title}</h5>
              <span className="source-score">
                {Math.round(source.relevanceScore * 100)}% match
              </span>
            </div>

            <div className="source-meta">
              <span className="source-name">{source.source}</span>
              {source.url && (
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="source-link"
                >
                  Read full article <ExternalLink size={12} />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SourcesList;
