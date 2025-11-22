# 📦 AI Video Detector - Installation from ZIP

## Quick Start Guide

Follow these simple steps to install the AI Video Detector Chrome extension from the ZIP file.

---

## 📥 Step 1: Download the ZIP File

Download **`ai-video-detector.zip`** to your computer.

---

## 📂 Step 2: Extract the ZIP File

### Windows:
1. Right-click on `ai-video-detector.zip`
2. Select **"Extract All..."**
3. Choose a location (e.g., Desktop or Documents)
4. Click **"Extract"**

### Mac:
1. Double-click `ai-video-detector.zip`
2. The folder will automatically extract to the same location

### Linux:
1. Right-click on `ai-video-detector.zip`
2. Select **"Extract Here"** or **"Extract To..."**

---

## ✅ Step 3: Verify the Folder Structure

After extraction, you should have a folder called **`ai-video-detector`** containing:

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
└── README.md
```

**⚠️ Important:** Make sure you extracted the folder, not just viewing the ZIP contents!

---

## 🌐 Step 4: Load Extension in Chrome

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

5. **Select the Extracted Folder**
   - Navigate to where you extracted the ZIP
   - Select the **`ai-video-detector`** folder (the one containing manifest.json)
   - Click **"Select Folder"** or **"Open"**

6. **Extension Loaded! 🎉**
   - You should see the AI Video Detector card appear in your extensions list
   - The extension icon should appear in your Chrome toolbar

---

## 🧪 Step 5: Test the Extension

1. Go to **[YouTube.com](https://www.youtube.com)**
2. Open **any video**
3. Look for the **"AI Check"** button on the video player
4. Click it to analyze the video!

You should also see:
- 🤖 A floating badge in the bottom-right corner
- The extension icon in your Chrome toolbar

---

## ⚙️ Step 6: Configure Settings (Optional)

1. **Right-click** the extension icon in Chrome toolbar
2. Select **"Options"**
3. Customize:
   - Display preferences (badge, button)
   - Detection sensitivity
   - Auto-analyze feature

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
- ✅ Make sure you **extracted the ZIP** (don't load the ZIP directly)
- ✅ Verify **Developer mode is enabled**
- ✅ Check that all files are in the folder
- ✅ Ensure **manifest.json** is in the root of the folder

### Button Doesn't Appear
- 🔄 **Refresh** the video page
- ✅ Make sure you're on a **supported platform**
- 🔍 Check browser console (F12) for errors

### Analysis Fails
- ▶️ Make sure the **video is loaded/playing**
- 🔄 Try a **different video**
- 🔧 Check console (F12) for JavaScript errors

### Extension Icon Missing
- ⚙️ Go to `chrome://extensions/`
- ✅ Verify the extension is **enabled** (blue toggle)
- 📌 Pin the extension: Click the puzzle icon (🧩) in toolbar → Pin AI Video Detector

---

## ❓ Common Questions

### Q: Do I need to keep the ZIP file?
**A:** No, you can delete it after extracting. Chrome only needs the extracted folder.

### Q: Can I move the folder after installing?
**A:** Yes, but you'll need to reload the extension:
1. Move the folder to new location
2. Go to `chrome://extensions/`
3. Click "Remove" on the old extension
4. Click "Load unpacked" and select the new location

### Q: Will the extension auto-update?
**A:** No, this is an unpacked extension. For updates:
1. Download the new ZIP
2. Extract it
3. Remove the old extension
4. Load the new version

### Q: Is my data safe?
**A:** Yes! This extension:
- ✅ Runs **locally** in your browser
- ✅ **No data** sent to external servers
- ✅ History stored **only on your device**
- ✅ **Open source** - all code is visible

---

## 📊 Usage Tips

### Getting Accurate Results
- 📺 Use on **high-quality videos** (720p or better)
- ⏱️ Let videos **load completely** before analyzing
- 🎯 Best for videos **30 seconds or longer**
- 🔁 Try **multiple videos** from same source for comparison

### Understanding Results
- **70%+ score** = High likelihood of AI generation
- **40-70% score** = Uncertain, needs more investigation
- **Below 40%** = Likely human-created

Remember: This tool uses heuristic analysis and isn't 100% accurate!

---

## 🆘 Need Help?

### Check the Console
1. Press **F12** to open Developer Tools
2. Click the **Console** tab
3. Look for red error messages
4. Share these errors if asking for help

### Extension Info
- **Version:** 1.0.0
- **Manifest Version:** 3
- **Compatible with:** Chrome 88+, Edge 88+

---

## 📄 Files Included

- **manifest.json** - Extension configuration
- **background.js** - Background service worker
- **content.js** - Main detection logic (~770 lines)
- **content.css** - Styling for overlays and buttons
- **popup.html/js/css** - Extension popup interface
- **settings.html/js/css** - Settings page
- **icons/** - Extension icons (3 sizes)
- **README.md** - Documentation

---

## 🎉 You're All Set!

The extension is now active and ready to detect AI-generated videos across 5 major platforms!

### Next Steps:
1. 🎬 Visit YouTube and test on some videos
2. ⚙️ Customize settings to your preference
3. 📊 View your analysis history in the popup
4. 📥 Export results for documentation

**Happy detecting!** 🤖🔍

---

## 📝 License

MIT License - Free to use and modify

---

## 🙏 Acknowledgments

Built with insights from AI detection research and computer vision techniques.

**Disclaimer:** This tool provides heuristic analysis and cannot definitively prove whether content is AI-generated. Use as one factor among many when evaluating video authenticity.