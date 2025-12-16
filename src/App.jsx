import { useState, useRef } from "react";
import "./App.css";

function App() {
  const [recording, setRecording] = useState(false);
  const [text, setText] = useState("");

  const mediaRecorderRef = useRef(null);
  const socketRef = useRef(null);
  const streamRef = useRef(null);

  const startRecording = async () => {
    try {
      setText("");

      // 🎤 Get mic access
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      // 🌐 Deepgram WebSocket
      const socket = new WebSocket(
        "wss://api.deepgram.com/v1/listen?model=nova-2&punctuate=true",
        ["token", import.meta.env.VITE_DEEPGRAM_API_KEY]
      );

      socketRef.current = socket;

      socket.onopen = () => {
        console.log("✅ Deepgram connected");

        const mediaRecorder = new MediaRecorder(stream, {
          mimeType: "audio/webm",
        });

        mediaRecorderRef.current = mediaRecorder;

        mediaRecorder.ondataavailable = (event) => {
          if (event.data.size > 0 && socket.readyState === 1) {
            socket.send(event.data);
          }
        };

        mediaRecorder.start(250);
        setRecording(true);
      };

      // ✅ FINAL transcript only (NO DOUBLE TEXT)
      socket.onmessage = (msg) => {
        const data = JSON.parse(msg.data);

        if (data.is_final) {
          const transcript = data.channel.alternatives[0].transcript;
          if (transcript) {
            setText((prev) => prev + " " + transcript);
          }
        }
      };

      socket.onerror = (err) => {
        console.error("WebSocket error:", err);
      };
    } catch (err) {
      alert("Microphone permission denied");
      console.error(err);
    }
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    socketRef.current?.close();
    streamRef.current?.getTracks().forEach((t) => t.stop());
    setRecording(false);
  };

  const toggleRecording = () => {
    recording ? stopRecording() : startRecording();
  };

  return (
    <div className="container">
      <div className="card">
        <h1>🎙 Wispr Flow</h1>
        <p className="subtitle">Voice to Text Desktop App</p>

        <button
          onClick={toggleRecording}
          className={recording ? "recording" : ""}
        >
          {recording ? "Listening..." : "Push to Talk"}
        </button>

        <textarea
          value={text}
          placeholder="Transcription will appear here..."
          readOnly
        />
      </div>
    </div>
  );
}

export default App;
