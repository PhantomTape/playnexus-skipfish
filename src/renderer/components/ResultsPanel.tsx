import React from 'react';
import './ResultsPanel.css';

interface ResultsPanelProps {
  result: any;
}

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ result }) => {
  if (!result) {
    return (
      <div className="results-panel glass-panel">
        <h2 className="panel-title">Scan Results</h2>
        <div className="empty-state">
          <div className="empty-icon">🛡️</div>
          <h3>No Results Yet</h3>
          <p>Start a Skipfish scan to discover web security issues.</p>
        </div>
      </div>
    );
  }

  const issuesBySeverity = result.issues?.reduce((acc: any, i: any) => {
    acc[i.severity] = (acc[i.severity] || 0) + 1;
    return acc;
  }, {}) || {};

  return (
    <div className="results-panel glass-panel">
      <h2 className="panel-title">Scan Results</h2>
      <div className="results-summary">
        <div className="summary-item">
          <strong>Status:</strong> <span className={`status-${result.status}`}>{result.status}</span>
        </div>
        {result.duration && (
          <div className="summary-item">
            <strong>Duration:</strong> {result.duration} seconds
          </div>
        )}
        {result.pages && (
          <div className="summary-item">
            <strong>Pages Scanned:</strong> {result.pages.length}
          </div>
        )}
        {result.issues && (
          <div className="summary-item">
            <strong>Issues Found:</strong> {result.issues.length}
          </div>
        )}
        {Object.keys(issuesBySeverity).length > 0 && (
          <div className="summary-item">
            <strong>By Severity:</strong>
            {Object.entries(issuesBySeverity).map(([sev, count]: [string, any]) => (
              <span key={sev} className={`severity-badge ${sev}`} style={{ marginLeft: '10px' }}>
                {sev}: {count}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="results-content">
        {result.issues && result.issues.length > 0 ? (
          <div className="issues-section">
            <h3 style={{ color: '#00ffff', marginBottom: '15px' }}>Security Issues</h3>
            <div className="issues-list" style={{ maxHeight: '400px', overflowY: 'auto' }}>
              {result.issues.map((issue: any, index: number) => (
                <div key={index} className={`issue-card glass-card severity-${issue.severity}`}>
                  <div className="issue-header">
                    <div className="issue-name">{issue.type}</div>
                    <div className={`issue-severity ${issue.severity}`}>{issue.severity.toUpperCase()}</div>
                  </div>
                  <div className="issue-details">
                    <div className="detail-row">
                      <span className="detail-label">URL:</span>
                      <span className="detail-value">{issue.url}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Description:</span>
                      <span className="detail-value">{issue.description}</span>
                    </div>
                    {issue.details && (
                      <div className="detail-row">
                        <span className="detail-label">Details:</span>
                        <span className="detail-value">{issue.details}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {result.pages && result.pages.length > 0 ? (
          <div className="pages-section" style={{ marginTop: '30px' }}>
            <h3 style={{ color: '#00ffff', marginBottom: '15px' }}>Scanned Pages</h3>
            {result.pages.map((page: any, index: number) => (
              <div key={index} className="page-card glass-card">
                <div className="page-header">
                  <div className="page-url">{page.url}</div>
                  <div className={`page-status status-${page.statusCode}`}>{page.statusCode}</div>
                </div>
                {page.issues > 0 && (
                  <div className="page-details">
                    <div className="detail-row">
                      <span className="detail-label">Issues:</span>
                      <span className="detail-value">{page.issues}</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
};
