# 🚀 AI Video Detector - Installation from GitHub

## Quick Start Guide

Follow these simple steps to install the AI Video Detector Chrome extension from GitHub.

---

## 📥 Step 1: Get the Code from GitHub

You have two options:

### Option A: Download as ZIP (Easier for beginners)

1. Go to the GitHub repository: **`https://github.com/stevetoldme/ai-video-detector`**
2. Click the green **"Code"** button
3. Select **"Download ZIP"**
4. Save the ZIP file to your computer
5. **Extract the ZIP** to a permanent location (e.g., `Documents/ai-video-detector`)

### Option B: Clone with Git (Recommended for developers)

```bash
# Navigate to where you want the extension
cd ~/Documents

# Clone the repository
git clone https://github.com/stevetoldme/ai-video-detector.git

# Enter the directory
cd ai-video-detector
```

**⚠️ Important:** Choose a **permanent location** for the folder. Don't delete it after installation - Chrome needs access to these files!

---

## 📂 Step 2: Verify the Folder Structure

After downloading/cloning, you should have a folder called **`ai-video-detector`** containing:

```
ai-video-detector/
├── icons/
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
├── manifest.json
├── background.js
├── content.js
├── content.css
├── popup.html
├── popup.js
├── popup.css
├── settings.html
├── settings.js
├── settings.css
├── README.md
└── INSTALL.md (this file)
```

---

## 🌐 Step 3: Load Extension in Chrome

1. **Open Chrome Browser**

2. **Go to Extensions Page**
   - Type `chrome://extensions/` in the address bar and press Enter
   - OR: Click the three dots (⋮) → More Tools → Extensions

3. **Enable Developer Mode**
   - Look for the toggle switch in the **top-right corner**
   - Turn it **ON** (it should turn blue)

4. **Load the Extension**
   - Click the **"Load unpacked"** button (top-left area)
   - A file browser window will open

5. **Select the Folder**
   - Navigate to where you downloaded/cloned the repository
   - Select the **`ai-video-detector`** folder (the one containing manifest.json)
   - Click **"Select Folder"** or **"Open"**

6. **Extension Loaded! 🎉**
   - You should see the AI Video Detector card appear in your extensions list
   - The extension icon should appear in your Chrome toolbar

---

## 🔄 Step 4: Keeping Your Extension Updated

### If You Downloaded as ZIP:
1. Go to the GitHub repository
2. Check if there are new releases or commits
3. Download the new version
4. Extract to the same location (overwrite files)
5. Go to `chrome://extensions/`
6. Click the **refresh icon (🔄)** on the AI Video Detector card

### If You Cloned with Git (Recommended):
```bash
# Navigate to the extension folder
cd ~/Documents/ai-video-detector

# Pull the latest changes
git pull origin main

# Reload the extension in Chrome
# Go to chrome://extensions/ and click the refresh icon
```

**Pro Tip:** Enable "Watch" on the GitHub repository to get notifications about updates!

---

## 🧪 Step 5: Test the Extension

1. Go to **[YouTube.com](https://www.youtube.com)**
2. Open **any video**
3. Look for the **🤖 AI Detector** floating badge in the bottom-right
4. Click it to analyze the video!

You should see:
- 🤖 A floating badge in the bottom-right corner
- The ability to scan videos for AI generation
- Detection results with detailed analysis

---

## ⚙️ Step 6: Configure Settings (Optional)

1. **Click** the extension icon in Chrome toolbar (or right-click it)
2. Select **"Options"**
3. Customize:
   - Display preferences (badge, button visibility)
   - Detection sensitivity (low/medium/high)
   - Auto-analyze feature
   - Platform-specific settings

---

## 🎮 Keyboard Shortcuts

- **`Ctrl+Shift+A`** (Mac: `Cmd+Shift+A`) - Analyze current video
- **`Ctrl+Shift+B`** (Mac: `Cmd+Shift+B`) - Toggle floating badge

---

## 🌍 Supported Platforms

✅ **YouTube** - Videos, Shorts, Live streams  
✅ **TikTok** - All video content  
✅ **Instagram** - Reels and video posts  
✅ **Facebook** - Video posts and Watch videos  
✅ **Twitter/X** - Video tweets  

---

## 🐛 Troubleshooting

### Extension Won't Load
- ✅ Make sure you **extracted the ZIP** if you downloaded (don't load the ZIP directly)
- ✅ Verify **Developer mode is enabled** in `chrome://extensions/`
- ✅ Check that all files are present in the folder
- ✅ Ensure **manifest.json** is in the root of the folder
- ✅ Check Chrome console (F12) for error messages

### Button Doesn't Appear on Videos
- 🔄 **Refresh** the video page (F5)
- ✅ Make sure you're on a **supported platform** (YouTube, TikTok, etc.)
- ⏱️ Wait for the video to **fully load**
- 📹 Try YouTube Shorts - floating badge should appear
- 🔍 Open browser console (F12) and look for errors

### "Extension Context Invalidated" Error
- 🔄 This happens after reloading the extension
- **Solution:** Simply refresh the page you're on
- The extension reloads properly after page refresh

### Analysis Fails or Gives Errors
- ▶️ Make sure the **video is loaded and playable**
- 🔄 Try a **different video** to rule out video-specific issues
- 📺 Best results with videos **720p or higher**
- ⏱️ Videos should be at least **10 seconds** long
- 🔧 Check browser console (F12) for JavaScript errors

### Extension Icon Missing from Toolbar
- ⚙️ Go to `chrome://extensions/`
- ✅ Verify the extension is **enabled** (blue toggle)
- 📌 Pin the extension: Click the puzzle icon (🧩) in toolbar → Pin AI Video Detector

### YouTube Shorts Not Working
- 🔄 Refresh the Shorts page
- ⏱️ Wait 2-3 seconds for the floating badge to appear
- ✅ The detector now supports Shorts with updated video element detection

---

## 💻 For Developers

### Tech Stack
- **Manifest V3** Chrome extension
- **Vanilla JavaScript** (no frameworks)
- **Canvas API** for frame analysis
- **Chrome Storage API** for settings and history

### Development Setup
```bash
# Clone the repo
git clone https://github.com/stevetoldme/ai-video-detector.git
cd ai-video-detector

# Make changes to the code
# Test by reloading the extension in chrome://extensions/

# Commit your changes
git add .
git commit -m "Description of changes"
git push origin main
```

### File Structure
- **manifest.json** - Extension configuration (Manifest V3)
- **background.js** - Background service worker
- **content.js** - Main detection logic (~1000 lines)
- **content.css** - Styling for UI overlays
- **popup.html/js/css** - Extension popup interface
- **settings.html/js/css** - Settings page
- **icons/** - Extension icons (16px, 48px, 128px)

### Contributing
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## ❓ Common Questions

### Q: Can I move the folder after installing?
**A:** Yes, but you'll need to reload the extension:
1. Move the folder to the new location
2. Go to `chrome://extensions/`
3. Click "Remove" on the AI Video Detector
4. Click "Load unpacked" and select the new location

### Q: How do I uninstall the extension?
**A:** Go to `chrome://extensions/`, find AI Video Detector, and click "Remove"

### Q: Will the extension auto-update?
**A:** No, unpacked extensions don't auto-update. To update:
- **ZIP users:** Download the latest version and extract over the old files, then refresh
- **Git users:** Run `git pull` and refresh the extension

### Q: Is my data safe?
**A:** Yes! This extension:
- ✅ Runs **locally** in your browser
- ✅ **No data** sent to external servers
- ✅ History stored **only on your device**
- ✅ **Open source** - inspect the code on GitHub

### Q: Does this work on other browsers?
**A:** Currently optimized for Chrome. May work on other Chromium browsers (Edge, Brave, Opera) but not fully tested.

### Q: Why does it say "Likely Human-Created" for AI videos?
**A:** AI detection on heavily compressed/edited social media videos is challenging. The tool provides probabilistic guidance, not certainty. See the detailed breakdown for specific indicators.

---

## 📊 Understanding Detection Results

### Score Ranges
- **50%+ score** = Likely AI-generated (HIGH confidence if 60%+)
- **30-50% score** = Uncertain, check detailed analysis
- **Below 30%** = Likely human-created

### What the Checks Mean
- **Temporal Consistency** - Looks for AI morphing vs normal edits
- **Edge Artifacts** - Detects over-sharpening or unnatural edges
- **Color Patterns** - Identifies too-uniform or synthetic colors
- **Texture Consistency** - Finds repetitive or overly smooth textures
- **Motion Blur** - Checks for physics-correct motion blur
- **Compression Artifacts** - Detects absence of normal compression

### Best Practices
- 📺 Analyze **high-quality videos** (720p+)
- ⏱️ Videos should be **10+ seconds**
- 🔁 Test **multiple videos** from same source
- 🎯 Use results as **one indicator**, not definitive proof
- 📊 Check the **detailed analysis** for specific patterns

---

## 🔗 Useful Links

- **GitHub Repository:** https://github.com/stevetoldme/ai-video-detector
- **Report Issues:** https://github.com/stevetoldme/ai-video-detector/issues
- **Latest Releases:** https://github.com/stevetoldme/ai-video-detector/releases
- **Contributing Guidelines:** CONTRIBUTING.md

---

## 🆘 Getting Help

### Found a Bug?
1. Check existing [GitHub Issues](https://github.com/stevetoldme/ai-video-detector/issues)
2. If not reported, create a new issue with:
   - Chrome version
   - Operating system
   - Steps to reproduce
   - Console errors (F12 → Console tab)
   - Screenshots if applicable

### Need a Feature?
Open a [Feature Request](https://github.com/stevetoldme/ai-video-detector/issues/new) on GitHub!

### Check the Console for Errors
1. Press **F12** to open Developer Tools
2. Click the **Console** tab
3. Look for red error messages
4. Include these in bug reports

---

## 📄 License

MIT License - See LICENSE file for details

This project is free and open source. You're welcome to:
- ✅ Use it personally or commercially
- ✅ Modify and distribute it
- ✅ Contribute improvements back to the project

---

## 🙏 Acknowledgments

Built with insights from AI detection research, computer vision techniques, and the open-source community.

Special thanks to all contributors who help improve this tool!

---

## ⚠️ Important Disclaimer

This tool provides **heuristic analysis** and cannot definitively prove whether content is AI-generated. Use it as **one factor among many** when evaluating video authenticity.

**The detector works best on:**
- ✅ Unedited or lightly edited videos
- ✅ High-quality source material
- ✅ Continuous shots (not heavy compilations)

**Limitations:**
- ❌ Heavily compressed social media videos are harder to analyze
- ❌ Edited compilations may mask AI signatures
- ❌ New AI models may evade current detection methods
- ❌ Results are probabilistic, not definitive

**Always:**
- 🔍 Verify through multiple sources
- 🎯 Look at context and metadata
- 📊 Consider multiple indicators
- 🤔 Use critical thinking

---

## 🎉 You're All Set!

The extension is now active and ready to detect AI-generated videos!

### Next Steps:
1. 🎬 Visit YouTube and test on videos
2. ⚙️ Customize settings to your preference
3. 📊 View analysis history in the popup
4. 📥 Export results for documentation
5. ⭐ Star the GitHub repo to show support!

**Happy detecting!** 🤖🔍

---

*Last updated: November 2025*
*Extension Version: 1.0.0*
*Chrome Compatibility: 88+*