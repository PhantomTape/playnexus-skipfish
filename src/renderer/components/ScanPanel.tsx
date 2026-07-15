import React, { useState } from 'react';
import './ScanPanel.css';

interface ScanPanelProps {
  onScanStart: (options: any) => void;
  onScanStop: () => void;
  isScanning: boolean;
  progress: number;
}

export const ScanPanel: React.FC<ScanPanelProps> = ({ onScanStart, onScanStop, isScanning, progress }) => {
  const [target, setTarget] = useState('https://example.com');
  const [output, setOutput] = useState('skipfish-output');
  const [dictionary, setDictionary] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [depth, setDepth] = useState(16);
  const [maxRequestCount, setMaxRequestCount] = useState(100000);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isScanning) {
      onScanStop();
    } else {
      onScanStart({
        target,
        output: output || undefined,
        dictionary: dictionary || undefined,
        auth: username && password ? { username, password } : undefined,
        depth: depth > 0 ? depth : undefined,
        maxRequestCount: maxRequestCount > 0 ? maxRequestCount : undefined
      });
    }
  };

  return (
    <div className="scan-panel glass-panel">
      <h2 className="panel-title">Skipfish Configuration</h2>
      <form onSubmit={handleSubmit} className="scan-form">
        <div className="form-group">
          <label className="form-label">Target URL</label>
          <input type="text" value={target} onChange={(e) => setTarget(e.target.value)} placeholder="https://example.com" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Output Directory</label>
          <input type="text" value={output} onChange={(e) => setOutput(e.target.value)} placeholder="skipfish-output" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Dictionary File (optional)</label>
          <input type="text" value={dictionary} onChange={(e) => setDictionary(e.target.value)} placeholder="/path/to/dictionary.wl" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Username</label>
          <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="username" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="password" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Max Depth: {depth}</label>
          <input type="range" min="1" max="32" value={depth} onChange={(e) => setDepth(parseInt(e.target.value))} className="neon-slider" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Max Request Count: {maxRequestCount}</label>
          <input type="range" min="1000" max="1000000" step="1000" value={maxRequestCount} onChange={(e) => setMaxRequestCount(parseInt(e.target.value))} className="neon-slider" disabled={isScanning} />
        </div>
        {isScanning && (
          <div className="progress-container">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <span className="progress-text">{progress}%</span>
          </div>
        )}
        <button type="submit" className={`scan-button neon-button ${isScanning ? 'pulsing' : ''}`}>
          {isScanning ? 'Stop Scan' : 'Start Skipfish Scan'}
        </button>
      </form>
    </div>
  );
};
