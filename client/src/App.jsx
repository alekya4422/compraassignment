import { useState } from "react";
import axios from "axios";
import initialLayout from "./data/initialLayout.json";
import WireframePreview from "./components/WireframePreview";

function App() {
  const [layout, setLayout] = useState(initialLayout);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = async () => {
    if (!message) return;

    const userMsg = {
      role: "user",
      content: message,
    };

    setMessages((prev) => [...prev, userMsg]);

    try {
      const response = await axios.post("http://localhost:3001/api/chat", {
        message,
        layout,
      });

      setLayout(response.data.updatedLayout);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: response.data.explanation,
        },
      ]);

      setMessage("");
    } catch (error) {
      console.log(error);
    }
  };

  const canvasWidth = layout?.canvas?.width || 900;
  const canvasHeight = layout?.canvas?.height || 1600;
  const scale = Math.min(480 / canvasWidth, 720 / canvasHeight);

  return (
    <div style={{ padding: "20px", boxSizing: "border-box" }}>
      <h1 style={{ marginBottom: "16px", fontSize: "24px", fontWeight: 600 }}>
        9:16 Portrait Layout
      </h1>

      <div
        style={{
          display: "flex",
          height: "calc(100vh - 72px)",
          minHeight: "624px",
        }}
      >
        {/* LEFT */}
        <div
          style={{
            width: "35%",
            borderRight: "1px solid #ccc",
            padding: "20px",
            boxSizing: "border-box",
          }}
        >
          <h2>Chat</h2>

          <div
            style={{
              height: "70%",
              overflowY: "auto",
              marginBottom: "16px",
            }}
          >
            {messages.map((msg, index) => (
              <div key={index} style={{ marginBottom: "10px" }}>
                <b>{msg.role}:</b> {msg.content}
              </div>
            ))}
          </div>

          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Enter instruction"
            style={{
              width: "100%",
              padding: "10px",
              boxSizing: "border-box",
              marginBottom: "10px",
            }}
          />

          <button
            onClick={sendMessage}
            style={{
              padding: "10px",
              width: "100%",
            }}
          >
            Send
          </button>
        </div>

        {/* RIGHT */}
        <div
          style={{
            width: "65%",
            padding: "20px",
            overflowY: "auto",
            boxSizing: "border-box",
          }}
        >
          <h2>Design Preview</h2>

          <div
            style={{
              width: `${canvasWidth * scale}px`,
              height: `${canvasHeight * scale}px`,
              maxWidth: "100%",
              maxHeight: "720px",
              border: "1px solid #999",
              background: "#fafafa",
              position: "relative",
              marginBottom: "24px",
              boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
              overflow: "hidden",
              borderRadius: "18px",
            }}
          >
            {layout?.elements?.map((element) => {
              const left = (element.x / canvasWidth) * 100;
              const top = (element.y / canvasHeight) * 100;
              const width = (element.width / canvasWidth) * 100;
              const height = (element.height / canvasHeight) * 100;

              return (
                <div
                  key={element.id}
                  style={{
                    position: "absolute",
                    left: `${left}%`,
                    top: `${top}%`,
                    width: `${width}%`,
                    height: `${height}%`,
                    border: "2px dashed #555",
                    background: "rgba(100, 116, 255, 0.08)",
                    color: "#111",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "14px",
                    textAlign: "center",
                    padding: "8px",
                    boxSizing: "border-box",
                  }}
                >
                  {element.label}
                </div>
              );
            })}
          </div>

          <h2>Updated Layout JSON</h2>
          <WireframePreview layout={layout} />
          <pre style={{ whiteSpace: "pre-wrap", wordWrap: "break-word" }}>
            {JSON.stringify(layout, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
}

export default App;