// AI Video Detector - Content Script
// This file is injected into video pages and handles detection

class VideoDetector {
  constructor() {
    this.platform = this.detectPlatform();
    this.videoElement = null;
    this.analyzing = false;
    this.settings = {};
    this.loadSettings();
  }

  async loadSettings() {
    const result = await chrome.storage.sync.get({
      showBadge: true,
      showButton: true,
      autoAnalyze: false,
      sensitivity: 'medium'
    });
    this.settings = result;
    this.initializeUI();
  }

  detectPlatform() {
    const hostname = window.location.hostname;
    if (hostname.includes('youtube.com')) return 'youtube';
    if (hostname.includes('tiktok.com')) return 'tiktok';
    if (hostname.includes('instagram.com')) return 'instagram';
    if (hostname.includes('facebook.com')) return 'facebook';
    if (hostname.includes('twitter.com') || hostname.includes('x.com')) return 'twitter';
    return 'unknown';
  }

  initializeUI() {
    if (this.settings.showButton) {
      if (this.platform === 'youtube') this.injectYouTubeButton();
      else if (this.platform === 'tiktok') this.injectTikTokButton();
      else if (this.platform === 'instagram') this.injectInstagramButton();
      else if (this.platform === 'facebook') this.injectFacebookButton();
      else if (this.platform === 'twitter') this.injectTwitterButton();
    }

    if (this.settings.showBadge) {
      this.injectFloatingBadge();
    }

    // Listen for keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'A') {
        e.preventDefault();
        this.startAnalysis();
      }
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'B') {
        e.preventDefault();
        this.toggleBadge();
      }
    });

    // Auto-analyze if enabled
    if (this.settings.autoAnalyze) {
      setTimeout(() => this.startAnalysis(), 2000);
    }
  }

  injectYouTubeButton() {
    // Watch for URL changes (YouTube is a Single Page App)
    let lastUrl = location.href;
    
    const checkForVideoChange = () => {
      const currentUrl = location.href;
      if (currentUrl !== lastUrl) {
        lastUrl = currentUrl;
        // URL changed, remove old button and inject new one
        const oldButton = document.getElementById('ai-detector-btn');
        if (oldButton) oldButton.remove();
        // Wait a bit for YouTube to load the new video
        setTimeout(() => this.tryInjectButton(), 1000);
      }
    };

    // Check for URL changes every 500ms
    setInterval(checkForVideoChange, 500);

    // Also use MutationObserver for immediate detection
    const observer = new MutationObserver(() => {
      this.tryInjectButton();
    });

    observer.observe(document.body, { childList: true, subtree: true });

    // Try to inject immediately
    this.tryInjectButton();
  }

  tryInjectButton() {
    // Only inject if we're on a video page
    if (!window.location.pathname.includes('/watch')) return;

    const controls = document.querySelector('.ytp-right-controls');
    if (controls && !document.getElementById('ai-detector-btn')) {
      const button = this.createAnalyzeButton();
      controls.insertBefore(button, controls.firstChild);
      this.findVideoElement();
    }
  }

  injectTikTokButton() {
    const observer = new MutationObserver(() => {
      const videoContainer = document.querySelector('[data-e2e="browse-video"]') || 
                            document.querySelector('video')?.closest('div[class*="DivVideoContainer"]');
      if (videoContainer && !document.getElementById('ai-detector-btn')) {
        const button = this.createAnalyzeButton();
        button.style.position = 'absolute';
        button.style.top = '20px';
        button.style.right = '20px';
        button.style.zIndex = '1000';
        videoContainer.style.position = 'relative';
        videoContainer.appendChild(button);
        this.findVideoElement();
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  injectInstagramButton() {
    const observer = new MutationObserver(() => {
      const videoContainer = document.querySelector('article video');
      if (videoContainer && !document.getElementById('ai-detector-btn')) {
        const wrapper = videoContainer.closest('article');
        if (wrapper) {
          const button = this.createAnalyzeButton();
          button.style.position = 'absolute';
          button.style.top = '20px';
          button.style.right = '20px';
          button.style.zIndex = '1000';
          wrapper.style.position = 'relative';
          wrapper.appendChild(button);
          this.findVideoElement();
        }
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  injectFacebookButton() {
    const observer = new MutationObserver(() => {
      const videoContainer = document.querySelector('video[data-video-id]') || 
                            document.querySelector('div[data-pagelet*="video"] video');
      if (videoContainer && !document.getElementById('ai-detector-btn')) {
        const wrapper = videoContainer.closest('div[role="article"]') || videoContainer.parentElement;
        if (wrapper) {
          const button = this.createAnalyzeButton();
          button.style.position = 'absolute';
          button.style.top = '20px';
          button.style.right = '20px';
          button.style.zIndex = '1000';
          wrapper.style.position = 'relative';
          wrapper.appendChild(button);
          this.findVideoElement();
        }
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  injectTwitterButton() {
    const observer = new MutationObserver(() => {
      const videoContainer = document.querySelector('div[data-testid="videoPlayer"]');
      if (videoContainer && !document.getElementById('ai-detector-btn')) {
        const button = this.createAnalyzeButton();
        button.style.position = 'absolute';
        button.style.top = '20px';
        button.style.right = '20px';
        button.style.zIndex = '1000';
        videoContainer.style.position = 'relative';
        videoContainer.appendChild(button);
        this.findVideoElement();
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  createAnalyzeButton() {
    const button = document.createElement('button');
    button.id = 'ai-detector-btn';
    button.className = 'ai-detector-analyze-btn';
    button.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
        <circle cx="12" cy="12" r="3"></circle>
      </svg>
      <span>AI Check</span>
    `;
    button.onclick = (e) => {
      e.stopPropagation();
      this.startAnalysis();
    };
    return button;
  }

  injectFloatingBadge() {
    if (document.getElementById('ai-detector-badge')) return;
    
    const badge = document.createElement('div');
    badge.id = 'ai-detector-badge';
    badge.className = 'ai-detector-badge';
    badge.innerHTML = `
      <div class="ai-detector-badge-content">
        <span class="ai-detector-badge-icon">🤖</span>
        <span class="ai-detector-badge-text">AI Detector</span>
      </div>
    `;
    badge.onclick = () => this.startAnalysis();
    document.body.appendChild(badge);
  }

  toggleBadge() {
    const badge = document.getElementById('ai-detector-badge');
    if (badge) {
      badge.style.display = badge.style.display === 'none' ? 'flex' : 'none';
    }
  }

findVideoElement() {
    if (this.platform === 'youtube') {
      // Try multiple selectors for both regular videos and Shorts
      this.videoElement = 
        document.querySelector('video.html5-main-video') ||  // Regular YouTube
        document.querySelector('#shorts-player video') ||    // Shorts (specific)
        document.querySelector('ytd-reel-video-renderer video') || // Shorts (alternate)
        document.querySelector('ytd-shorts video') ||         // Shorts (another variant)
        document.querySelector('video');                      // Generic fallback
    } else if (this.platform === 'tiktok') {
      this.videoElement = document.querySelector('video');
    } else if (this.platform === 'instagram') {
      this.videoElement = document.querySelector('article video');
    } else if (this.platform === 'facebook') {
      this.videoElement = document.querySelector('video[data-video-id]') || 
                         document.querySelector('div[data-pagelet*="video"] video');
    } else if (this.platform === 'twitter') {
      this.videoElement = document.querySelector('div[data-testid="videoPlayer"] video');
    }
    
    // Log what we found for debugging
    if (this.videoElement) {
      console.log('Found video element:', this.videoElement.className || 'no class');
    } else {
      console.log('No video element found');
    }
  }

  async startAnalysis() {
    if (this.analyzing) {
      this.showNotification('Analysis already in progress', 'info');
      return;
    }
    
    this.findVideoElement();
    
    if (!this.videoElement) {
      // Show helpful message with refresh option
      this.showRefreshPrompt();
      return;
    }

    // Check if video is actually loaded and ready
    if (!this.videoElement.duration || this.videoElement.duration === 0 || isNaN(this.videoElement.duration)) {
      this.showNotification('Video is still loading. Please wait a moment and try again.', 'info');
      return;
    }

    this.analyzing = true;
    this.showProgressOverlay();

    try {
      const frames = await this.extractFrames(10);
      const results = await this.analyzeFrames(frames);
      this.showResults(results);
      this.saveToHistory(results);
    } catch (error) {
      console.error('Analysis error:', error);
      this.showNotification('Analysis failed: ' + error.message, 'error');
    } finally {
      this.analyzing = false;
      this.hideProgressOverlay();
    }
  }

  showRefreshPrompt() {
    const prompt = document.createElement('div');
    prompt.id = 'ai-detector-refresh-prompt';
    prompt.className = 'ai-detector-overlay';
    prompt.innerHTML = `
      <div class="ai-detector-progress-content" style="text-align: center;">
        <h3>⚠️ Video Not Found</h3>
        <p style="margin: 20px 0; color: #666;">
          The AI detector couldn't find a video on this page.<br>
          This sometimes happens on YouTube.
        </p>
        <div style="display: flex; gap: 12px; justify-content: center;">
          <button onclick="location.reload()" style="
            padding: 12px 24px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            border-radius: 8px;
            font-weight: 600;
            cursor: pointer;
            font-size: 14px;
          ">
            🔄 Refresh Page
          </button>
          <button onclick="document.getElementById('ai-detector-refresh-prompt').remove()" style="
            padding: 12px 24px;
            background: #e5e7eb;
            color: #374151;
            border: none;
            border-radius: 8px;
            font-weight: 600;
            cursor: pointer;
            font-size: 14px;
          ">
            Cancel
          </button>
        </div>
        <p style="margin-top: 20px; font-size: 12px; color: #999;">
          💡 Tip: Make sure the video is playing before analyzing
        </p>
      </div>
    `;
    document.body.appendChild(prompt);
  }

  showProgressOverlay() {
    const overlay = document.createElement('div');
    overlay.id = 'ai-detector-progress';
    overlay.className = 'ai-detector-overlay';
    overlay.innerHTML = `
      <div class="ai-detector-progress-content">
        <div class="ai-detector-spinner"></div>
        <h3>Analyzing Video...</h3>
        <div class="ai-detector-progress-bar">
          <div class="ai-detector-progress-fill" id="progress-fill"></div>
        </div>
        <p id="progress-text">Initializing...</p>
      </div>
    `;
    document.body.appendChild(overlay);
  }

  hideProgressOverlay() {
    const overlay = document.getElementById('ai-detector-progress');
    if (overlay) overlay.remove();
  }

  updateProgress(percent, text) {
    const fill = document.getElementById('progress-fill');
    const progressText = document.getElementById('progress-text');
    if (fill) fill.style.width = percent + '%';
    if (progressText) progressText.textContent = text;
  }

  async extractFrames(count) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const video = this.videoElement;
    const frames = [];

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const duration = video.duration;
    const originalTime = video.currentTime;

    for (let i = 0; i < count; i++) {
      this.updateProgress(20 + (i / count) * 30, `Extracting frame ${i + 1}/${count}...`);
      
      const time = (duration / (count + 1)) * (i + 1);
      
      await new Promise((resolve) => {
        video.currentTime = time;
        video.onseeked = () => {
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          frames.push({ time, data: imageData, url: canvas.toDataURL() });
          resolve();
        };
      });
    }

    video.currentTime = originalTime;
    return frames;
  }

async analyzeFrames(frames) {
    this.updateProgress(50, 'Running AI detection algorithms...');

    // Adjust thresholds based on sensitivity setting
    const sensitivityMultiplier = {
      low: 0.7,
      medium: 1.0,
      high: 1.3
    }[this.settings.sensitivity];

    const checks = {
      temporalConsistency: this.analyzeTemporalConsistency(frames, sensitivityMultiplier),
      edgeArtifacts: this.analyzeEdgeArtifacts(frames, sensitivityMultiplier),
      colorPatterns: this.analyzeColorPatterns(frames, sensitivityMultiplier),
      textureConsistency: this.analyzeTextureConsistency(frames, sensitivityMultiplier),
      motionBlur: this.analyzeMotionBlur(frames, sensitivityMultiplier),
      compressionArtifacts: this.analyzeCompressionArtifacts(frames, sensitivityMultiplier)
    };

    this.updateProgress(90, 'Calculating results...');

const scores = Object.values(checks).map(c => c.score);
    
    // ============================================
    // IMPROVED SCORING ALGORITHM - OPTIMIZED FOR SOCIAL MEDIA AI DETECTION
    // ============================================
    
    // Detect if video is heavily edited (scene cuts indicate editing)
    const temporalDetails = checks.temporalConsistency.details || '';
    console.log('Temporal details:', temporalDetails);
    const sceneCuts = temporalDetails.match(/(\d+) scene cuts/);
    const numSceneCuts = sceneCuts ? parseInt(sceneCuts[1]) : 0;
    const isEditedVideo = numSceneCuts >= 5;
    console.log('Scene cuts detected:', numSceneCuts, 'Is edited:', isEditedVideo);
    console.log('Original scores:', scores);
    
    // For edited videos, ignore zero-score checks (they're not informative due to editing/compression)
    // Use only the checks that actually detected something
    let relevantScores = scores;
    if (isEditedVideo) {
      const nonZeroScores = scores.filter(s => s > 0);
      console.log('Non-zero scores:', nonZeroScores);
      // Only use non-zero scores if we have at least 3 checks with data
      if (nonZeroScores.length >= 3) {
        relevantScores = nonZeroScores;
        console.log('Using filtered scores:', relevantScores);
      }
    }
    
    // Get individual scores from relevant checks
    const maxScore = Math.max(...relevantScores);
    const avgScore = relevantScores.reduce((a, b) => a + b, 0) / relevantScores.length;
    
    // Count how many checks show AI indicators (lowered thresholds for social media)
    const highScores = relevantScores.filter(s => s > 60).length;    // Very suspicious
    const mediumScores = relevantScores.filter(s => s > 35).length;  // Moderately suspicious
    const lowScores = relevantScores.filter(s => s > 20).length;     // Slightly suspicious
    
 // Calculate weighted overall score
    let overallScore;
    
    // NEW: Check if most/all checks are detecting something (even if moderate)
    // This catches AI with consistent moderate signals across all systems
    const checksWithSignals = relevantScores.filter(s => s > 15).length;
    const totalChecks = relevantScores.length;
    const signalRatio = checksWithSignals / totalChecks;
    
// Multi-check consistency boost (only apply when there's already strong evidence)
    let consistencyMultiplier = 1.0;
    
    // Only boost if we already have strong signals - prevents false positives on borderline cases
const hasStrongEvidence = avgScore > 27 || maxScore > 32;
    
    if (hasStrongEvidence) {
      if (signalRatio >= 0.8) {  // 80%+ of checks showing something
        consistencyMultiplier = 1.3;  // Moderate boost - AI patterns across all systems
      } else if (signalRatio >= 0.6) {  // 60%+ of checks
        consistencyMultiplier = 1.2;  // Gentle boost
      }
    }
    
    if (highScores >= 1) {
      // If ANY check is very high (>60%), weight it heavily
      // AI patterns in even one area are significant
      overallScore = Math.max(maxScore * 0.8 + avgScore * 0.2, avgScore * 1.3);
    } else if (mediumScores >= 3) {
      // If 3+ checks are medium (>35%), that's very significant
      overallScore = avgScore * 1.4;
    } else if (mediumScores >= 2) {
      // If 2 checks are medium, boost significantly
      overallScore = avgScore * 1.3;
    } else if (lowScores >= 4) {
      // If 4+ checks show low scores (>20%), AI is possible
      overallScore = avgScore * 1.2;
    } else {
      // Use straight average
      overallScore = avgScore;
    }
    
    // Apply consistency multiplier
    overallScore = overallScore * consistencyMultiplier;
    
    // Cap at 100%
    overallScore = Math.min(100, overallScore);
    
    // Determine confidence based on pattern
    let confidence;
    if (highScores >= 2 || maxScore > 80) {
      confidence = 'high';
    } else if (highScores >= 1 || mediumScores >= 3 || overallScore > 40) {
      confidence = 'medium';
    } else if (mediumScores >= 2 || overallScore > 25) {
      confidence = 'low-medium';
    } else {
      confidence = 'low';
    }
    
return {
      overallScore,
      isLikelyAI: overallScore > 29,
      confidence,
      checks,
      videoInfo: {
        duration: this.videoElement.duration.toFixed(2),
        width: this.videoElement.videoWidth,
        height: this.videoElement.videoHeight,
        platform: this.platform,
        url: window.location.href
      },
      frames
    };
  }

  // Analysis Methods
analyzeTemporalConsistency(frames, multiplier = 1) {
    if (frames.length < 2) return { score: 0, details: 'Not enough frames', flags: [] };
    
    let hardCuts = 0; // Intentional scene changes (NORMAL)
    let gradualMorphing = 0; // Suspicious AI-like morphing
    let totalChange = 0;
    
    for (let i = 1; i < frames.length; i++) {
      const diff = this.compareFrames(frames[i-1].data, frames[i].data);
      totalChange += diff.changePercent;
      
      // Hard cuts (>70% change) are NORMAL editing - don't count as AI
      if (diff.changePercent > 70) {
        hardCuts++;
      }
      // Medium changes (20-60%) could indicate AI morphing - these are suspicious
      else if (diff.changePercent > 20 && diff.changePercent < 60) {
        gradualMorphing++;
      }
    }
    
    const avgChange = totalChange / (frames.length - 1);
    
    // Calculate ratios
    const hardCutRatio = hardCuts / (frames.length - 1);
    const morphingRatio = gradualMorphing / (frames.length - 1);
    
    // Score based on AI-like behaviors
    let score = 0;
    
    // High gradual morphing ratio is suspicious (AI trait)
    if (morphingRatio > 0.3) score += 40;
    else if (morphingRatio > 0.2) score += 20;
    
    // Very few cuts + moderate change = smooth morphing (AI trait)
    if (hardCutRatio < 0.1 && avgChange > 15 && avgChange < 50) score += 30;
    
    // Extremely high average change with few cuts = unstable generation
    if (avgChange > 50 && hardCutRatio < 0.15) score += 30;
    
    score = Math.min(100, score * multiplier);
    
    const flags = [];
    if (morphingRatio > 0.3) flags.push('High gradual morphing detected');
    if (hardCutRatio < 0.1 && avgChange > 15) flags.push('Continuous smooth changes (AI trait)');
    
    return {
      score,
      details: `${hardCuts} scene cuts, ${gradualMorphing} gradual changes. Avg: ${avgChange.toFixed(1)}%`,
      flags
    };
  }

  compareFrames(frame1, frame2) {
    let totalDiff = 0;
    const threshold = 30;
    let changedPixels = 0;

    for (let i = 0; i < frame1.data.length; i += 4) {
      const diff = Math.abs(frame1.data[i] - frame2.data[i]) +
                   Math.abs(frame1.data[i+1] - frame2.data[i+1]) +
                   Math.abs(frame1.data[i+2] - frame2.data[i+2]);
      
      totalDiff += diff;
      if (diff > threshold) changedPixels++;
    }

    return {
      avgDiff: totalDiff / (frame1.data.length / 4),
      changePercent: (changedPixels / (frame1.data.length / 4)) * 100
    };
  }

analyzeEdgeArtifacts(frames, multiplier = 1) {
    let aiLikeScore = 0;
    let totalSharpness = 0;
    let totalUniformity = 0;
    
    frames.forEach(frame => {
      const edges = this.detectEdges(frame.data);
      totalSharpness += edges.sharpness;
      totalUniformity += edges.uniformity;
      
      // AI videos often have VERY sharp edges (over-sharpened)
      if (edges.sharpness > 0.7) aiLikeScore += 20;
      
      // AI videos have unnatural edge uniformity (too consistent)
      if (edges.uniformity > 0.15) aiLikeScore += 15;
      
      // Combination: very sharp AND very uniform = highly suspicious
      if (edges.sharpness > 0.6 && edges.uniformity > 0.12) aiLikeScore += 25;
    });
    
    const avgSharpness = totalSharpness / frames.length;
    const avgUniformity = totalUniformity / frames.length;
    const score = Math.min(100, (aiLikeScore / frames.length) * multiplier);
    
    const flags = [];
    if (avgSharpness > 0.7) flags.push('Overly sharp edges (AI over-sharpening)');
    if (avgUniformity > 0.15) flags.push('Unnatural edge consistency');
    
    return {
      score,
      details: `Avg sharpness: ${(avgSharpness * 100).toFixed(1)}%, uniformity: ${(avgUniformity * 100).toFixed(1)}%`,
      flags
    };
  }

  detectEdges(imageData) {
    let sharpEdges = 0;
    let totalEdges = 0;
    
    for (let y = 1; y < imageData.height - 1; y += 2) {
      for (let x = 1; x < imageData.width - 1; x += 2) {
        const idx = (y * imageData.width + x) * 4;
        const intensity = (imageData.data[idx] + imageData.data[idx+1] + imageData.data[idx+2]) / 3;
        
        const rightIdx = (y * imageData.width + (x+1)) * 4;
        const rightIntensity = (imageData.data[rightIdx] + imageData.data[rightIdx+1] + imageData.data[rightIdx+2]) / 3;
        
        const diff = Math.abs(intensity - rightIntensity);
        if (diff > 20) {
          totalEdges++;
          if (diff > 50) sharpEdges++;
        }
      }
    }

    return {
      sharpness: totalEdges > 0 ? sharpEdges / totalEdges : 0,
      uniformity: totalEdges / (imageData.width * imageData.height)
    };
  }

analyzeColorPatterns(frames, multiplier = 1) {
    let aiColorScore = 0;
    let totalSaturation = 0;
    let totalUniformity = 0;
    
    frames.forEach(frame => {
      const colors = this.analyzeColorDistribution(frame.data);
      totalSaturation += colors.saturationAvg;
      totalUniformity += colors.uniformity;
      
      // AI often has unnaturally high saturation (overly vibrant)
      if (colors.saturationAvg > 160) aiColorScore += 15;
      
      // AI tends to have very uniform color distribution (too consistent)
      if (colors.uniformity > 0.25) aiColorScore += 20;
      
      // Combination: high saturation + high uniformity = AI "too perfect" colors
      if (colors.saturationAvg > 140 && colors.uniformity > 0.2) aiColorScore += 25;
      
      // Very low saturation can also indicate AI (washed out/flat)
      if (colors.saturationAvg < 60) aiColorScore += 10;
    });
    
    const avgSaturation = totalSaturation / frames.length;
    const avgUniformity = totalUniformity / frames.length;
    const score = Math.min(100, (aiColorScore / frames.length) * multiplier);
    
    const flags = [];
    if (avgSaturation > 160) flags.push('Unnaturally vibrant colors');
    if (avgSaturation < 60) flags.push('Washed out/flat colors (AI trait)');
    if (avgUniformity > 0.25) flags.push('Too-uniform color distribution');
    
    return {
      score,
      details: `Avg saturation: ${avgSaturation.toFixed(1)}, uniformity: ${(avgUniformity * 100).toFixed(1)}%`,
      flags
    };
  }

  analyzeColorDistribution(imageData) {
    let totalSaturation = 0;
    const colorBuckets = new Array(8).fill(0);
    
    for (let i = 0; i < imageData.data.length; i += 40) {
      const r = imageData.data[i];
      const g = imageData.data[i+1];
      const b = imageData.data[i+2];
      
      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      const saturation = max > 0 ? ((max - min) / max) * 255 : 0;
      totalSaturation += saturation;
      
      const bucket = Math.floor((r + g + b) / 3 / 32);
      colorBuckets[bucket]++;
    }

    const samples = imageData.data.length / 40;
    const maxBucket = Math.max(...colorBuckets);
    
    return {
      saturationAvg: totalSaturation / samples,
      uniformity: maxBucket / samples
    };
  }

analyzeTextureConsistency(frames, multiplier = 1) {
    let aiTextureScore = 0;
    let totalVariance = 0;
    let totalRepetition = 0;
    
    frames.forEach(frame => {
      const texture = this.analyzeTexture(frame.data);
      totalVariance += texture.variance;
      totalRepetition += texture.repetition;
      
      // AI often has too-smooth textures (low variance = lack of natural grain)
      if (texture.variance < 800) aiTextureScore += 20;
      
      // AI can have repetitive patterns (tiling/copying)
      if (texture.repetition > 0.5) aiTextureScore += 25;
      
      // Combination: smooth + repetitive = highly suspicious
      if (texture.variance < 600 && texture.repetition > 0.4) aiTextureScore += 30;
      
      // Very high variance can also be AI (synthetic noise)
      if (texture.variance > 3000) aiTextureScore += 15;
    });
    
    const avgVariance = totalVariance / frames.length;
    const avgRepetition = totalRepetition / frames.length;
    const score = Math.min(100, (aiTextureScore / frames.length) * multiplier);
    
    const flags = [];
    if (avgVariance < 800) flags.push('Overly smooth textures (lacks natural grain)');
    if (avgRepetition > 0.5) flags.push('Repetitive texture patterns');
    if (avgVariance > 3000) flags.push('Synthetic noise patterns');
    
    return {
      score,
      details: `Texture variance: ${avgVariance.toFixed(0)}, repetition: ${(avgRepetition * 100).toFixed(1)}%`,
      flags
    };
  }

  analyzeTexture(imageData) {
    let variance = 0;
    let prev = 0;
    let repetitionCount = 0;
    
    for (let i = 0; i < imageData.data.length; i += 160) {
      const val = (imageData.data[i] + imageData.data[i+1] + imageData.data[i+2]) / 3;
      variance += Math.pow(val - 128, 2);
      if (Math.abs(val - prev) < 5) repetitionCount++;
      prev = val;
    }

    const samples = imageData.data.length / 160;
    return {
      variance: variance / samples,
      repetition: repetitionCount / samples
    };
  }

analyzeMotionBlur(frames, multiplier = 1) {
    let aiBlurScore = 0;
    let suspiciousFrames = 0;
    let totalBlur = 0;
    
    if (frames.length >= 2) {
      for (let i = 1; i < frames.length; i++) {
        const motion = this.compareFrames(frames[i-1].data, frames[i].data);
        const blur = this.detectBlur(frames[i].data);
        totalBlur += blur;
        
        // High motion but no blur = AI (physics incorrect)
        if (motion.changePercent > 30 && blur < 0.3) {
          aiBlurScore += 30;
          suspiciousFrames++;
        }
        
        // Low motion but lots of blur = AI over-blurring
        if (motion.changePercent < 15 && blur > 0.6) {
          aiBlurScore += 20;
          suspiciousFrames++;
        }
        
        // Very consistent blur across all frames = AI (too uniform)
        if (i > 2 && Math.abs(blur - totalBlur / i) < 0.05) {
          aiBlurScore += 10;
        }
      }
    }
    
    const avgBlur = totalBlur / Math.max(1, frames.length);
    const score = Math.min(100, (aiBlurScore / Math.max(1, frames.length - 1)) * multiplier);
    
    const flags = [];
    if (suspiciousFrames > frames.length * 0.3) flags.push('Inconsistent motion blur patterns');
    if (avgBlur < 0.25) flags.push('Missing motion blur (AI physics error)');
    
    return {
      score,
      details: `${suspiciousFrames} suspicious frames, avg blur: ${(avgBlur * 100).toFixed(1)}%`,
      flags
    };
  }

  detectBlur(imageData) {
    let sharpEdges = 0;
    for (let i = 0; i < imageData.data.length; i += 400) {
      if (i + 4 < imageData.data.length) {
        const diff = Math.abs(imageData.data[i] - imageData.data[i+4]);
        if (diff > 30) sharpEdges++;
      }
    }
    return sharpEdges / (imageData.data.length / 400);
  }

analyzeCompressionArtifacts(frames, multiplier = 1) {
    let aiCompressionScore = 0;
    let totalBlockiness = 0;
    let lowCompressionFrames = 0;
    
    frames.forEach(frame => {
      const artifacts = this.detectCompressionArtifacts(frame.data);
      totalBlockiness += artifacts.blockiness;
      
      // Too little compression = suspicious (AI or heavily processed)
      if (artifacts.blockiness < 0.3) {
        aiCompressionScore += 20;
        lowCompressionFrames++;
      }
      
      // Too much blockiness = suspicious (AI struggling with compression)
      if (artifacts.blockiness > 0.8) {
        aiCompressionScore += 15;
      }
      
      // Perfect medium compression is most natural
      if (artifacts.blockiness >= 0.3 && artifacts.blockiness <= 0.5) {
        // Natural compression - reduce score
        aiCompressionScore -= 5;
      }
    });
    
    const avgBlockiness = totalBlockiness / frames.length;
    const score = Math.max(0, Math.min(100, (aiCompressionScore / frames.length) * multiplier));
    
    const flags = [];
    if (avgBlockiness < 0.3) flags.push('Too clean (lacking natural compression)');
    if (lowCompressionFrames > frames.length * 0.5) flags.push('Unnaturally low compression artifacts');
    if (avgBlockiness > 0.8) flags.push('Excessive compression artifacts');
    
    return {
      score,
      details: `Avg compression: ${(avgBlockiness * 100).toFixed(1)}%, ${lowCompressionFrames} unusually clean frames`,
      flags
    };
  }

  detectCompressionArtifacts(imageData) {
    let blockTransitions = 0;
    const blockSize = 8;
    
    for (let y = 0; y < imageData.height - blockSize; y += blockSize) {
      for (let x = 0; x < imageData.width - blockSize; x += blockSize) {
        const idx1 = (y * imageData.width + x) * 4;
        const idx2 = (y * imageData.width + (x + blockSize)) * 4;
        const diff = Math.abs(imageData.data[idx1] - imageData.data[idx2]);
        if (diff > 40) blockTransitions++;
      }
    }

    return {
      blockiness: blockTransitions / ((imageData.width / blockSize) * (imageData.height / blockSize))
    };
  }

  showResults(results) {
    // Store results globally for export functions to access
    window._currentDetectionResults = results;
    
    const overlay = document.createElement('div');
    overlay.id = 'ai-detector-results';
    overlay.className = 'ai-detector-overlay';
    overlay.innerHTML = `
      <div class="ai-detector-results-content">
        <div class="ai-detector-results-header">
          <h2>🤖 AI Detection Results</h2>
          <div class="header-actions">
            <button class="action-btn" onclick="document.getElementById('ai-detector-results').querySelector('.export-btn').click()" title="Export Results">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
            </button>
            <button class="ai-detector-close" onclick="this.closest('.ai-detector-overlay').remove()">×</button>
          </div>
        </div>
        
        <div class="ai-detector-results-summary ${results.isLikelyAI ? 'likely-ai' : 'likely-human'}">
          <div class="result-icon">${results.isLikelyAI ? '🤖' : '👤'}</div>
          <div class="result-text">
            <h3>${results.isLikelyAI ? 'Likely AI-Generated' : 'Likely Human-Created'}</h3>
            <p>Confidence: <strong>${results.confidence.toUpperCase()}</strong></p>
            <p style="font-size: 12px; margin-top: 4px; opacity: 0.8;">(Visual analysis only - see below)</p>
          </div>
          <div class="result-score">
            <div class="score-value">${results.overallScore.toFixed(0)}%</div>
            <div class="score-label">AI Likelihood</div>
          </div>
        </div>

        <div class="ai-detector-video-info">
          <span><strong>Platform:</strong> ${results.videoInfo.platform}</span>
          <span><strong>Duration:</strong> ${results.videoInfo.duration}s</span>
          <span><strong>Resolution:</strong> ${results.videoInfo.width}×${results.videoInfo.height}</span>
        </div>

        ${Object.values(results.checks).some(c => c.score > 70) ? `
        <div style="
          background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);
          border-left: 4px solid #dc2626;
          padding: 16px;
          margin: 0 30px 20px;
          border-radius: 8px;
        ">
          <strong style="color: #991b1b; display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
            🚨 Strong AI Indicators Detected
          </strong>
          <p style="color: #7f1d1d; font-size: 13px; margin: 0;">
            One or more detection methods show <strong>very high AI likelihood (70%+)</strong>. Even if the overall score seems low, 
            individual high scores are <strong>significant indicators</strong> of AI generation. Pay special attention to checks with red scores below.
          </p>
        </div>
        ` : ''}

        <div style="
          background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
          border-left: 4px solid #f59e0b;
          padding: 16px;
          margin: 0 30px 20px;
          border-radius: 8px;
        ">
          <strong style="color: #92400e; display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
            🎤 Audio Analysis Not Included
          </strong>
          <p style="color: #78350f; font-size: 13px; margin: 0 0 10px;">
            This tool only analyzes <strong>visual content</strong>. Videos with real footage but AI-generated voice-overs will NOT be detected. To check for AI audio:
          </p>
          <ul style="color: #78350f; font-size: 13px; margin: 0 0 0 20px; line-height: 1.7;">
            <li>Listen for <strong>unnatural pauses</strong> or rhythm</li>
            <li>Check if <strong>emotions sound genuine</strong></li>
            <li>Notice if there's <strong>consistent tone</strong> throughout</li>
            <li>Look for <strong>lack of breathing sounds</strong></li>
            <li>Check if <strong>pronunciation is too perfect</strong></li>
          </ul>
          <p style="color: #78350f; font-size: 12px; margin: 10px 0 0; font-style: italic;">
            💡 Common AI voice tools: ElevenLabs, Murf.ai, Play.ht, Descript Overdub
          </p>
        </div>

        <div class="ai-detector-checks">
          <h3>Detailed Visual Analysis</h3>
          ${Object.entries(results.checks).map(([key, check]) => `
            <div class="check-item ${check.score > 60 ? 'high' : check.score > 30 ? 'medium' : 'low'}">
              <div class="check-header">
                <span class="check-name">${key.replace(/([A-Z])/g, ' $1').trim()}</span>
                <span class="check-score">${check.score.toFixed(0)}%</span>
              </div>
              <div class="check-bar">
                <div class="check-fill" style="width: ${check.score}%"></div>
              </div>
              <p class="check-details">${check.details}</p>
              ${check.flags && check.flags.length > 0 ? `
                <div class="check-flags">
                  ${check.flags.map(flag => `<span class="flag">${flag}</span>`).join('')}
                </div>
              ` : ''}
            </div>
          `).join('')}
        </div>

        <div class="results-actions">
          <button class="export-btn">
            📥 Export Results
          </button>
          <button class="share-btn">
            📋 Copy to Clipboard
          </button>
        </div>

        <div class="ai-detector-disclaimer">
          <strong>⚠️ Important Limitations:</strong> 
          <ul style="margin: 10px 0 0 20px; line-height: 1.8; font-size: 13px;">
            <li><strong>Visual Analysis Only:</strong> This tool analyzes video frames but does NOT check audio, voice-overs, music, or narration.</li>
            <li><strong>AI Voice-Overs:</strong> Videos with real footage but AI-generated voice-overs will NOT be detected.</li>
            <li><strong>Heuristic Methods:</strong> Results are not definitive and should be considered alongside other evidence.</li>
            <li><strong>False Negatives:</strong> AI-edited or partially AI-generated content may not be detected.</li>
            <li><strong>Evolving Technology:</strong> AI generation tools improve constantly, making detection increasingly difficult.</li>
          </ul>
          <p style="margin-top: 12px; font-size: 13px;">
            <strong>💡 Best Practice:</strong> Use this tool as ONE factor in your evaluation. Always check audio separately, verify sources, and look for multiple indicators before drawing conclusions.
          </p>
        </div>
      </div>
    `;
document.body.appendChild(overlay);
    
    // Attach event listeners for export buttons (remove old overlay if exists)
    const oldOverlay = document.getElementById('ai-detector-results');
    if (oldOverlay && oldOverlay !== overlay) {
      oldOverlay.remove();
    }
    
    const exportBtn = overlay.querySelector('.export-btn');
    const shareBtn = overlay.querySelector('.share-btn');
    
    // Use named functions so we can remove duplicates
    exportBtn.addEventListener('click', window.aiDetectorExportResults);
    shareBtn.addEventListener('click', window.aiDetectorCopyResults);
  }

  async saveToHistory(results) {
    try {
      const history = await chrome.storage.local.get(['history']);
      const historyArray = history.history || [];
      
      historyArray.unshift({
        url: window.location.href,
        platform: this.platform,
        timestamp: Date.now(),
        results: {
          ...results,
          frames: undefined // Don't store frame data to save space
        }
      });
      
      // Keep only last 100 analyses
      await chrome.storage.local.set({ history: historyArray.slice(0, 100) });
    } catch (error) {
      console.error('Failed to save to history:', error);
    }
  }

  showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `ai-detector-notification ${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => notification.classList.add('show'), 100);
    setTimeout(() => {
      notification.classList.remove('show');
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }
}

// Replace BOTH export functions with these fixed versions:

window.aiDetectorExportResults = function() {
  const results = window._currentDetectionResults;
  if (!results) {
    alert('No results to export');
    return;
  }
  
  try {
    // Create a readable text report
    const textReport = `
AI VIDEO DETECTION REPORT
========================
Generated: ${new Date().toLocaleString()}
Platform: ${results.videoInfo.platform}
URL: ${results.videoInfo.url}

VERDICT: ${results.isLikelyAI ? 'LIKELY AI-GENERATED' : 'LIKELY HUMAN-CREATED'}
Overall Score: ${results.overallScore.toFixed(1)}%
Confidence: ${results.confidence.toUpperCase()}

VIDEO INFORMATION:
- Duration: ${results.videoInfo.duration}s
- Resolution: ${results.videoInfo.width}x${results.videoInfo.height}

DETAILED ANALYSIS:
${Object.entries(results.checks).map(([name, check]) => `
${name.replace(/([A-Z])/g, ' $1').trim()}:
  Score: ${check.score.toFixed(1)}%
  Details: ${check.details}
  ${check.flags && check.flags.length > 0 ? 'Flags: ' + check.flags.join(', ') : ''}
`).join('\n')}

DISCLAIMER:
This analysis uses heuristic methods and is not definitive. 
Results should be considered alongside other evidence.
    `.trim();

    const textBlob = new Blob([textReport], { type: 'text/plain' });
    const textUrl = URL.createObjectURL(textBlob);
    const textA = document.createElement('a');
    textA.href = textUrl;
    textA.download = `ai-detection-report-${Date.now()}.txt`;
    document.body.appendChild(textA);
    textA.click();
    document.body.removeChild(textA);
    URL.revokeObjectURL(textUrl);

    // Show success notification
    const notification = document.createElement('div');
    notification.className = 'ai-detector-notification success';
    notification.textContent = 'Report exported successfully!';
    document.body.appendChild(notification);
    setTimeout(() => notification.classList.add('show'), 100);
    setTimeout(() => {
      notification.classList.remove('show');
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  } catch (error) {
    console.error('Export error:', error);
    alert('Export failed: ' + error.message);
  }
};

window.aiDetectorCopyResults = function() {
  const results = window._currentDetectionResults;
  if (!results) {
    alert('No results to copy');
    return;
  }
  
  try {
    const summary = `
AI Video Detection Results
Verdict: ${results.isLikelyAI ? 'Likely AI-Generated' : 'Likely Human-Created'}
Score: ${results.overallScore.toFixed(0)}% AI Likelihood
Confidence: ${results.confidence}
Platform: ${results.videoInfo.platform}
URL: ${results.videoInfo.url}
    `.trim();

    navigator.clipboard.writeText(summary).then(() => {
      const notification = document.createElement('div');
      notification.className = 'ai-detector-notification success';
      notification.textContent = 'Results copied to clipboard!';
      document.body.appendChild(notification);
      setTimeout(() => notification.classList.add('show'), 100);
      setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
      }, 3000);
    }).catch(err => {
      console.error('Clipboard error:', err);
      alert('Failed to copy to clipboard: ' + err.message);
    });
  } catch (error) {
    console.error('Copy error:', error);
    alert('Copy failed: ' + error.message);
  }
};

// Initialize detector
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => new VideoDetector());
} else {
  new VideoDetector();
}

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'analyze') {
    const detector = new VideoDetector();
    detector.startAnalysis();
  }
});