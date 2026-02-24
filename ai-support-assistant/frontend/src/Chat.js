import React, { useEffect, useState } from "react";
import { sendChatMessage, fetchConversation } from "./api";

function Chat() {
  const [sessionId, setSessionId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // Generate sessionId on first load
  useEffect(() => {
    let id = localStorage.getItem("sessionId");

    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem("sessionId", id);
    }

    setSessionId(id);
  }, []);

  // Fetch previous conversation
  useEffect(() => {
    if (!sessionId) return;

    const loadConversation = async () => {
      try {
        const data = await fetchConversation(sessionId);
        setMessages(data);
      } catch (error) {
        console.error(error);
      }
    };

    loadConversation();
  }, [sessionId]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = {
      role: "user",
      content: input,
      created_at: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const data = await sendChatMessage(sessionId, input);

      const assistantMessage = {
        role: "assistant",
        content: data.reply,
        created_at: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      alert("Error sending message");
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString();
  };

  return (
    <div className="chat-container">
      <div className="messages">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`message ${msg.role}`}
          >
            <div className="message-content">
              {msg.content}
            </div>
            <div className="timestamp">
              {formatTime(msg.created_at)}
            </div>
          </div>
        ))}

        {loading && (
          <div className="message assistant">
            <div className="message-content">
              Typing...
            </div>
          </div>
        )}
      </div>

      <div className="input-area">
        <input
          type="text"
          placeholder="Ask something..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) =>
            e.key === "Enter" && handleSend()
          }
        />
        <button onClick={handleSend}>
          Send
        </button>
      </div>
    </div>
  );
}

export default Chat;