// ============================================
// settings.js
// ============================================
/*
document.addEventListener('DOMContentLoaded', loadSettings);

document.getElementById('show-badge').addEventListener('change', saveSetting);
document.getElementById('show-button').addEventListener('change', saveSetting);
document.getElementById('auto-analyze').addEventListener('change', saveSetting);
document.getElementById('sensitivity').addEventListener('change', saveSetting);
document.getElementById('export-data').addEventListener('click', exportData);
document.getElementById('clear-all-data').addEventListener('click', clearAllData);

async function loadSettings() {
  const settings = await chrome.storage.sync.get({
    showBadge: true,
    showButton: true,
    autoAnalyze: false,
    sensitivity: 'medium'
  });

  document.getElementById('show-badge').checked = settings.showBadge;
  document.getElementById('show-button').checked = settings.showButton;
  document.getElementById('auto-analyze').checked = settings.autoAnalyze;
  document.getElementById('sensitivity').value = settings.sensitivity;
}

async function saveSetting() {
  const settings = {
    showBadge: document.getElementById('show-badge').checked,
    showButton: document.getElementById('show-button').checked,
    autoAnalyze: document.getElementById('auto-analyze').checked,
    sensitivity: document.getElementById('sensitivity').value
  };

  await chrome.storage.sync.set(settings);
  showSaveIndicator();
}

function showSaveIndicator() {
  const indicator = document.getElementById('save-indicator');
  indicator.style.display = 'block';
  setTimeout(() => {
    indicator.style.display = 'none';
  }, 2000);
}

async function exportData() {
  const result = await chrome.storage.local.get(['history']);
  const history = result.history || [];

  const data = {
    exportDate: new Date().toISOString(),
    version: '1.0.0',
    totalAnalyses: history.length,
    history: history
  };

  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ai-detector-export-${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(url);

  alert('History exported successfully!');
}

async function clearAllData() {
  if (confirm('Are you sure you want to clear ALL data? This cannot be undone.')) {
    await chrome.storage.local.clear();
    await chrome.storage.sync.clear();
    alert('All data cleared successfully!');
    loadSettings();
  }
}
*/