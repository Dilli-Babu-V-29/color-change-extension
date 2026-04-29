# Background Color Changer Chrome Extension

A simple Chrome extension that allows users to dynamically change the background color of any website.

## Features

- **Color Picker**: Choose any color using the HTML5 color picker
- **Quick Colors**: Select from preset colors for quick changes
- **Apply Button**: Apply the selected color to the current website
- **Reset Button**: Restore the original background color
- **Live Preview**: See the selected color value in real-time

## Installation

1. **Download or clone** this repository to your local machine
2. **Open Chrome** and navigate to `chrome://extensions/`
3. **Enable Developer Mode** using the toggle in the top-right corner
4. **Click "Load unpacked"** and select the extension folder
5. **Verify** the extension appears in your extensions list

## Usage

1. **Navigate** to any website
2. **Click** the extension icon in your Chrome toolbar
3. **Choose** a color using:
   - The color picker for custom colors
   - Quick color presets for common colors
4. **Click "Apply"** to change the background color
5. **Click "Reset"** to restore the original background color

## Files Structure

```
Extension/
  manifest.json      # Extension configuration
  popup.html         # Popup interface HTML
  popup.css          # Popup styling
  popup.js           # Popup functionality
  content.js         # Content script for applying colors
  README.md          # This file
  icon16.png         # 16x16 icon
  icon48.png         # 48x48 icon
  icon128.png        # 128x128 icon
```

## How It Works

1. **Popup Interface**: When you click the extension icon, a popup opens with color selection options
2. **Message Passing**: The popup sends messages to the content script when you apply colors
3. **Content Script**: The content script modifies the webpage's background by creating an overlay element
4. **Persistence**: The original background color is stored for easy reset functionality

## Permissions

- `activeTab`: Access to the currently active tab
- `scripting`: Required to inject content scripts
- `<all_urls>`: Works on all websites

## Compatibility

- Chrome 88+
- Works on most websites (some sites with complex CSS may have limitations)

## Troubleshooting

- If the color doesn't apply, try refreshing the page and reapplying
- Some websites with complex background styles may override the extension
- The extension works best on standard HTML pages

## Developer Notes

The extension uses Manifest V3, the latest Chrome extension format. It creates a high-z-index overlay element to ensure the background color change is visible on most websites.
