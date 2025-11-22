chrome.runtime.onInstalled.addListener(() => {
  console.log('AI Video Detector installed successfully!');
  
  // Set default settings
  chrome.storage.sync.get({
    showBadge: true,
    showButton: true,
    autoAnalyze: false,
    sensitivity: 'medium'
  }, (items) => {
    chrome.storage.sync.set(items);
  });
});

// Handle keyboard shortcuts
chrome.commands.onCommand.addListener((command) => {
  if (command === 'analyze-video') {
    chrome.tabs.query({ active: true, currentWindow: true }, ([tab]) => {
      chrome.tabs.sendMessage(tab.id, { action: 'analyze' });
    });
  } else if (command === 'toggle-badge') {
    chrome.tabs.query({ active: true, currentWindow: true }, ([tab]) => {
      chrome.tabs.sendMessage(tab.id, { action: 'toggleBadge' });
    });
  }
});

// Listen for messages
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'analyze') {
    chrome.tabs.query({ active: true, currentWindow: true }, ([tab]) => {
      chrome.tabs.sendMessage(tab.id, { action: 'startAnalysis' });
    });
  }
  return true;
});

// Update badge when history changes
chrome.storage.onChanged.addListener((changes, namespace) => {
  if (namespace === 'local' && changes.history) {
    const historyLength = changes.history.newValue?.length || 0;
    if (historyLength > 0) {
      chrome.action.setBadgeText({ text: historyLength.toString() });
      chrome.action.setBadgeBackgroundColor({ color: '#667eea' });
    } else {
      chrome.action.setBadgeText({ text: '' });
    }
  }
});