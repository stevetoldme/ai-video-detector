// ============================================
// README.md
// ============================================
/*
# AI Video Detector - Chrome Extension

Detect AI-generated videos on popular social media platforms with advanced heuristic analysis.

## 🌟 Features

- ✅ **Multi-Platform Support**: YouTube, TikTok, Instagram, Facebook, Twitter/X
- 🔍 **6 Detection Algorithms**: Temporal consistency, edge artifacts, color patterns, texture analysis, motion blur, compression artifacts
- ⚙️ **Customizable Settings**: Adjust sensitivity, display options, auto-analyze
- 📊 **Analysis History**: Track all your video analyses
- 📥 **Export Results**: Download detailed JSON and text reports
- ⌨️ **Keyboard Shortcuts**: Quick access with Ctrl+Shift+A
- 🎨 **Beautiful UI**: Modern, responsive interface

## 📦 Installation

### From Source

1. Download or clone this repository
2. Open Chrome and go to `chrome://extensions/`
3. Enable "Developer mode" (top right)
4. Click "Load unpacked"
5. Select the `ai-video-detector` folder

### Icons

Create simple 16x16, 48x48, and 128x128 PNG icons with a robot/AI theme and place them in the `icons/` folder.

## 🚀 Usage

### Basic Usage

1. Navigate to a supported video platform (YouTube, TikTok, Instagram, Facebook, Twitter)
2. Click the "AI Check" button on the video player
3. Wait for analysis to complete
4. Review detailed results

### Keyboard Shortcuts

- `Ctrl+Shift+A` (Mac: `Cmd+Shift+A`): Analyze current video
- `Ctrl+Shift+B` (Mac: `Cmd+Shift+B`): Toggle floating badge

### Settings

Right-click the extension icon → Options to customize:
- Display preferences
- Detection sensitivity
- Auto-analyze videos
- Export/clear data

## 🔬 Detection Methods

1. **Temporal Consistency**: Detects unnatural transitions between frames
2. **Edge Artifacts**: Identifies artificial edge patterns
3. **Color Patterns**: Finds unusual color distributions
4. **Texture Consistency**: Spots repetitive or overly smooth textures
5. **Motion Blur**: Checks if motion blur matches movement
6. **Compression Artifacts**: Analyzes compression patterns

## ⚠️ Disclaimer

This tool uses heuristic analysis methods and **cannot definitively prove** whether a video is AI-generated. Results should be considered as one factor among many when evaluating video authenticity. False positives and negatives can occur.

## 🛠️ Technical Details

- **Manifest Version**: 3
- **Permissions**: activeTab, storage, downloads
- **Frameworks**: Vanilla JavaScript (no dependencies)
- **Storage**: Chrome Storage API (sync + local)

## 📝 Version History

### v1.0.0 (Current)
- Initial release
- Support for 5 major platforms
- 6 detection algorithms
- Export functionality
- Keyboard shortcuts
- Customizable settings

## 🤝 Contributing

Contributions welcome! Areas for improvement:
- Additional platform support
- More detection algorithms
- ML-based detection
- Performance optimizations

## 📄 License

MIT License - Feel free to use and modify

## 🙏 Acknowledgments

Built with insights from AI detection research and computer vision techniques.
*/