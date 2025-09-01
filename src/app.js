import React, { useState } from "react";

function App() {
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [response, setResponse] = useState("");

  // 🎤 Start voice recognition
  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition is not supported in your browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setListening(true);
      setTranscript("");
      setResponse("");
    };

    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      setTranscript(text);

      // Generate simple AI response
      const reply = generateResponse(text);
      setResponse(reply);

      // Speak response
      speakResponse(reply);
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognition.start();
  };

  // 🧠 Simple AI response generator (you can improve later)
  const generateResponse = (text) => {
    const lower = text.toLowerCase();
    if (lower.includes("hello")) return "Hello! How can I help you today?";
    if (lower.includes("time"))
      return `The current time is ${new Date().toLocaleTimeString()}`;
    if (lower.includes("your name")) return "I am your AI speech assistant.";
    return "Sorry, I didn’t understand that.";
  };

  // 🔊 Speak the AI response
  const speakResponse = (message) => {
    const synth = window.speechSynthesis;
    const utterance = new SpeechSynthesisUtterance(message);
    utterance.lang = "en-US";
    synth.speak(utterance);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px", fontFamily: "Arial" }}>
      <h1>🎙️ Simple AI Speech Assistant</h1>

      <button
        onClick={startListening}
        disabled={listening}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          cursor: listening ? "not-allowed" : "pointer",
        }}
      >
        {listening ? "Listening..." : "Start Speaking"}
      </button>

      <div style={{ marginTop: "30px" }}>
        <h3>🗣️ You said:</h3>
        <p>{transcript || "..."}</p>

        <h3>🤖 AI Response:</h3>
        <p>{response || "..."}</p>
      </div>
    </div>
  );
}

export default App;
