# Safalator

A free, lightweight Safari extension for macOS that lets you instantly translate selected text on any webpage — no API key required.

## Features

- Select any text on a webpage → **Copy** or **Translate** buttons appear instantly
- Translation popup opens near the selected text
- Popup is **draggable** — move it anywhere on screen
- Closes when you click outside or press ✕
- Supports **22 languages** with automatic source language detection
- Set your target language from the toolbar icon
- No API key, no account, no tracking

## How It Works

Uses the [Google Translate](https://translate.google.com) public endpoint with automatic language detection (`sl=auto`). No registration or API key is needed. Free to use.

---

## Installation

### Option 1 — Pre-built app (No Xcode needed)

1. Go to the [Releases](../../releases) page and download **Safalator.zip**
2. Unzip and move `safalator.app` to your **Applications** folder
3. Open the app once — a window will appear, you can close it
4. In Safari, go to **Settings → Advanced** and enable **"Show features for web developers"**
5. Go to **Develop → Allow Unsigned Extensions**
6. Go to **Safari → Settings → Extensions** and enable **Safalator**
7. Done — select any text on a webpage to start translating

> **Note:** You may need to re-enable "Allow Unsigned Extensions" each time you restart Safari.

> **Gatekeeper warning:** If macOS says the app can't be opened, go to **System Settings → Privacy & Security** and click **"Open Anyway"**.

---

### Option 2 — Build from source

> Requires Xcode installed.

1. Clone the repository
   ```bash
   git clone https://github.com/your-username/safalator.git
   ```
2. Open `safalator.xcodeproj` in Xcode
3. Press `Cmd + R` to build and run
4. Follow steps 4–7 from Option 1

---

## Usage

1. Select any text on a webpage
2. A small **Copy / Translate** menu appears above the selection
3. Click **Translate** — the popup appears below the selected text
4. Drag the popup anywhere, copy the result, or dismiss it

To change the target language, click the **Safalator icon** in the Safari toolbar.

## Supported Languages

Arabic, Chinese, Dutch, English, French, German, Greek, Hindi, Indonesian, Italian, Japanese, Korean, Polish, Portuguese, Romanian, Russian, Spanish, Swedish, Thai, Turkish, Ukrainian, Vietnamese

## Tech Stack

| Layer | Technology |
|---|---|
| Extension type | Safari Web Extension |
| Languages | JavaScript, HTML, CSS, Swift (minimal wrapper) |
| Translation API | Google Translate (free, no key required) |
| Build tool | Xcode |

## License

MIT
