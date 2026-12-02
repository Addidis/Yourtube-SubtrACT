# 🔇 Youtube subtrACT

![Platform](https://shields.io)
![Manifest](https://shields.io)
![License](https://shields.io)

A lightweight, zero-dependency Manifest V3 browser extension that automatically **mutes**, **fast-forwards (`16x`)**, and **clicks Skip** on YouTube video advertisements—while leaving your normal video volume and playback speed completely untouched.

---

## ✨ Features
* **Tab-Specific Muting:** Mutes only the YouTube video player (`video.html5-main-video`) during commercials without silencing your other browser tabs or PC audio.
* **16x Fast-Forward & Auto-Skip:** Accelerates unskippable segments to `16x` speed and automatically clicks YouTube's **Skip** button the instant it appears.
* **Smart State Restoration:** Remembers your exact volume level and playback speed before an ad starts and restores them the millisecond your video resumes.
* **100% Transparent & Lightweight:** Just two tiny plain-text files (`manifest.json` and `content.js`) with zero background trackers, external servers, or heavy memory usage.

---

## 🚀 Installation Guide (Chrome, Edge, or Brave)

1. **Download the Extension**
   * Go to the **[Releases](../../releases)** page on the right sidebar and download **`Youtube-subtrACT-v1.0.zip`** *(or click the green **<> Code** button → **Download ZIP**)*.
   * Extract the `.zip` into a permanent folder on your PC (e.g., `C:\Users\YourName\Documents\Youtube-subtrACT`).
   > **Important:** Do not delete or move this folder after installing, as your browser reads the extension directly from it.

2. **Enable Developer Mode**
   * Open your browser and go to **`chrome://extensions`** *(or `edge://extensions` / `brave://extensions`)*.
   * Toggle **Developer mode** **ON** in the top-right corner.

3. **Load the Extension**
   * Click **Load unpacked** in the top-left corner.
   * Select your extracted **`Youtube-subtrACT`** folder and click **Select Folder**.
   * Refresh any open YouTube tabs—and enjoy uninterrupted videos!

---

## 🛠️ How It Works
Every `100ms`, `content.js` checks if YouTube's player container (`.html5-video-player`) has the `ad-showing` or `ad-interrupting` class:
* **When an ad starts:** Saves your current `volume`, `muted` state, and `playbackRate`, sets `video.muted = true`, accelerates playback to `16x`, and clicks any visible skip button (`.ytp-ad-skip-button`, `.ytp-ad-skip-button-modern`, etc.).
* **When the ad ends:** Immediately restores your saved volume, mute state, and playback speed.
