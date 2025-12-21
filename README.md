# 🎙️ Wispr Flow – Voice to Text Desktop App (Clone)

A cross-platform **voice-to-text desktop application** inspired by Wispr Flow.  
This project demonstrates real-time speech transcription using modern web and desktop technologies.

---

## Project Overview

Wispr Flow Clone allows users to convert their voice into text using a **Push-to-Talk** workflow.  
The application captures microphone audio, streams it in real time, and displays accurate transcriptions with low latency.

The focus of this project is **functionality, clean architecture, and real-world integration**, not pixel-perfect UI.

---

## Tech Stack

**Frontend**
- React.js
- Vite
- HTML5 / CSS3

**Desktop Framework**
- Tauri (Cross-platform desktop app)

**Speech-to-Text**
- Deepgram Real-Time Speech API (WebSocket)

**Languages & Tools**
- JavaScript
- Rust (Tauri backend)
- Git & GitHub

---

## How to Run the Project

### Clone the repository
```bash
git clone https://github.com/rahulkumar/wispr-flow-clone.git

cd wispr-clone


## 🏗️ Architecture

User
 ↓
React UI (Button click)
 ↓
Microphone (MediaRecorder)
 ↓
WebSocket Stream
 ↓
Deepgram Speech API
 ↓
Text Response
 ↓
React UI (Textarea)


##  Demo Video

 https://youtube.com/shorts/kWWmikpIyyg?si=WR9ZqJaRZiYCDvEb
