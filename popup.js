// ============================================
// popup.js
// ============================================
/*
document.addEventListener('DOMContentLoaded', async () => {
  updateStatus();
  loadStats();
  
  document.getElementById('analyze-btn').addEventListener('click', analyzeVideo);
  document.getElementById('history-btn').addEventListener('click', toggleHistory);
  document.getElementById('settings-btn').addEventListener('click', openSettings);
  document.getElementById('clear-history').addEventListener('click', clearHistory);
});

async function updateStatus() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const statusCard = document.getElementById('status-card');
  const statusText = document.getElementById('status-text');
  
  const supportedSites = ['youtube.com', 'tiktok.com', 'instagram.com', 'facebook.com', 'twitter.com', 'x.com'];
  const isSupported = supportedSites.some(site => tab.url.includes(site));
  
  if (isSupported) {
    statusCard.className = 'status-card success';
    statusCard.querySelector('.status-icon').textContent = '✅';
    statusText.textContent = 'Ready to analyze!';
    document.getElementById('analyze-btn').disabled = false;
  } else {
    statusCard.className = 'status-card warning';
    statusCard.querySelector('.status-icon').textContent = '⚠️';
    statusText.textContent = 'Navigate to a supported platform';
    document.getElementById('analyze-btn').disabled = true;
  }
}

async function analyzeVideo() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  chrome.tabs.sendMessage(tab.id, { action: 'analyze' });
  
  const statusText = document.getElementById('status-text');
  statusText.textContent = 'Analysis started...';
  
  setTimeout(() => {
    loadStats();
  }, 2000);
}

async function loadStats() {
  const result = await chrome.storage.local.get(['history']);
  const history = result.history || [];
  
  const totalAnalyzed = history.length;
  const aiDetected = history.filter(item => item.results.isLikelyAI).length;
  
  document.getElementById('total-analyzed').textContent = totalAnalyzed;
  document.getElementById('ai-detected').textContent = aiDetected;
}

function toggleHistory() {
  const historySection = document.getElementById('history-section');
  const statsSection = document.getElementById('stats-section');
  
  if (historySection.style.display === 'none') {
    historySection.style.display = 'block';
    statsSection.style.display = 'none';
    loadHistory();
  } else {
    historySection.style.display = 'none';
    statsSection.style.display = 'block';
  }
}

async function loadHistory() {
  const result = await chrome.storage.local.get(['history']);
  const history = result.history || [];
  const historyList = document.getElementById('history-list');
  
  if (history.length === 0) {
    historyList.innerHTML = '<p class="empty-message">No analyses yet</p>';
    return;
  }
  
  historyList.innerHTML = history.slice(0, 10).map(item => `
    <div class="history-item ${item.results.isLikelyAI ? 'ai' : 'human'}">
      <div class="history-header">
        <span class="history-platform">${item.platform}</span>
        <span class="history-verdict">${item.results.isLikelyAI ? '🤖 AI' : '👤 Human'}</span>
      </div>
      <div class="history-score">${item.results.overallScore.toFixed(0)}% AI likelihood</div>
      <div class="history-time">${new Date(item.timestamp).toLocaleString()}</div>
      <a href="${item.url}" target="_blank" class="history-link">View video →</a>
    </div>
  `).join('');
}

async function clearHistory() {
  if (confirm('Are you sure you want to clear all analysis history?')) {
    await chrome.storage.local.set({ history: [] });
    loadHistory();
    loadStats();
  }
}

function openSettings() {
  chrome.runtime.openOptionsPage();
}
*/

// ============================================
// popup.css
// ============================================
/*
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  width: 380px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background: #f9fafb;
}

.header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 24px 20px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.header-icon {
  font-size: 32px;
}

.header-text h1 {
  font-size: 20px;
  margin-bottom: 4px;
}

.header-text p {
  font-size: 13px;
  opacity: 0.9;
}

.content {
  padding: 20px;
}

.status-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  border-radius: 12px;
  margin-bottom: 16px;
  border: 2px solid;
  transition: all 0.3s;
}

.status-card.success {
  background: #f0fdf4;
  border-color: #86efac;
  color: #166534;
}

.status-card.warning {
  background: #fffbeb;
  border-color: #fde68a;
  color: #92400e;
}

.status-icon {
  font-size: 24px;
}

.status-card p {
  font-size: 14px;
  font-weight: 500;
}

.btn {
  width: 100%;
  padding: 14px;
  border: none;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  margin-bottom: 12px;
}

.btn-primary:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(102, 126, 234, 0.3);
}

.btn-primary:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.quick-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-bottom: 20px;
}

.btn-secondary {
  background: white;
  color: #667eea;
  border: 2px solid #667eea;
  font-size: 14px;
}

.btn-secondary:hover {
  background: #667eea;
  color: white;
}

.stats {
  background: white;
  padding: 16px;
  border-radius: 12px;
  margin-bottom: 20px;
  border: 1px solid #e5e7eb;
}

.stats h3 {
  font-size: 14px;
  margin-bottom: 12px;
  color: #374151;
}

.stat-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.stat-item {
  text-align: center;
  padding: 12px;
  background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%);
  border-radius: 8px;
}

.stat-value {
  font-size: 28px;
  font-weight: bold;
  color: #667eea;
}

.stat-label {
  font-size: 12px;
  color: #6b7280;
  margin-top: 4px;
}

.history {
  background: white;
  padding: 16px;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  margin-bottom: 20px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.section-header h3 {
  font-size: 14px;
  color: #374151;
}

.btn-icon {
  background: none;
  border: none;
  font-size: 18px;
  cursor: pointer;
  padding: 4px;
  opacity: 0.7;
  transition: opacity 0.2s;
}

.btn-icon:hover {
  opacity: 1;
}

#history-list {
  max-height: 300px;
  overflow-y: auto;
}

.history-item {
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 8px;
  border: 1px solid;
  transition: all 0.2s;
}

.history-item.ai {
  background: #fef2f2;
  border-color: #fecaca;
}

.history-item.human {
  background: #f0fdf4;
  border-color: #bbf7d0;
}

.history-item:hover {
  transform: translateX(4px);
}

.history-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 6px;
}

.history-platform {
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  color: #6b7280;
}

.history-verdict {
  font-size: 13px;
  font-weight: 600;
}

.history-score {
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 4px;
  color: #374151;
}

.history-time {
  font-size: 11px;
  color: #9ca3af;
  margin-bottom: 6px;
}

.history-link {
  font-size: 12px;
  color: #667eea;
  text-decoration: none;
  font-weight: 500;
}

.history-link:hover {
  text-decoration: underline;
}

.empty-message {
  text-align: center;
  color: #9ca3af;
  font-size: 13px;
  padding: 20px;
}

.supported-platforms, .keyboard-shortcuts {
  background: white;
  padding: 16px;
  border-radius: 12px;
  margin-bottom: 12px;
  border: 1px solid #e5e7eb;
}

.supported-platforms h4, .keyboard-shortcuts h4 {
  font-size: 13px;
  color: #374151;
  margin-bottom: 10px;
}

.platform-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.platform-badge {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 600;
}

.shortcut-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.shortcut-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
}

kbd {
  background: #f3f4f6;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 600;
  border: 1px solid #d1d5db;
}
*/

// ============================================
// settings.html
// ============================================
/*
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>AI Video Detector - Settings</title>
  <link rel="stylesheet" href="settings.css">
</head>
<body>
  <div class="container">
    <header>
      <h1>🤖 AI Video Detector Settings</h1>
      <p>Customize your detection experience</p>
    </header>

    <main>
      <section class="settings-section">
        <h2>Display Options</h2>
        
        <div class="setting-item">
          <div class="setting-info">
            <label for="show-badge">Show Floating Badge</label>
            <p>Display a floating badge on video pages</p>
          </div>
          <label class="toggle">
            <input type="checkbox" id="show-badge">
            <span class="slider"></span>
          </label>
        </div>

        <div class="setting-item">
          <div class="setting-info">
            <label for="show-button">Show Analyze Button</label>
            <p>Add an analyze button to video players</p>
          </div>
          <label class="toggle">
            <input type="checkbox" id="show-button">
            <span class="slider"></span>
          </label>
        </div>
      </section>

      <section class="settings-section">
        <h2>Detection Settings</h2>
        
        <div class="setting-item">
          <div class="setting-info">
            <label for="auto-analyze">Auto-Analyze Videos</label>
            <p>Automatically analyze videos when they load</p>
          </div>
          <label class="toggle">
            <input type="checkbox" id="auto-analyze">
            <span class="slider"></span>
          </label>
        </div>

        <div class="setting-item">
          <div class="setting-info">
            <label for="sensitivity">Detection Sensitivity</label>
            <p>Adjust how strict the AI detection is</p>
          </div>
          <select id="sensitivity" class="select-input">
            <option value="low">Low - Fewer false positives</option>
            <option value="medium">Medium - Balanced</option>
            <option value="high">High - More sensitive</option>
          </select>
        </div>
      </section>

      <section class="settings-section">
        <h2>Data & Privacy</h2>
        
        <div class="setting-item">
          <button class="btn btn-secondary" id="export-data">
            📥 Export Analysis History
          </button>
        </div>

        <div class="setting-item">
          <button class="btn btn-danger" id="clear-all-data">
            🗑️ Clear All Data
          </button>
        </div>
      </section>

      <section class="settings-section">
        <h2>About</h2>
        <div class="about-content">
          <p><strong>AI Video Detector</strong> v1.0.0</p>
          <p>Detect AI-generated videos using advanced heuristic analysis</p>
          <p class="note">⚠️ Results are not definitive and should be used alongside other evidence</p>
        </div>
      </section>

      <div class="save-indicator" id="save-indicator">
        ✅ Settings saved automatically
      </div>
    </main>
  </div>

  <script src="settings.js"></script>
</body>
</html>
*/