import React, { useState } from "react";

function ChatBot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (input.trim() === "") return;
    setMessages([...messages, { from: "user", text: input }]);
    setMessages((prev) => [
      ...prev,
      { from: "bot", text: "Thanks for your query. A doctor will assist soon." },
    ]);
    setInput("");
  };

  return (
    <div className="chatbot">
      <h4>ChatBot</h4>
      <div className="chat-window">
        {messages.map((msg, i) => (
          <p key={i} className={msg.from}>{msg.text}</p>
        ))}
      </div>
      <input
        type="text"
        placeholder="Ask something..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={handleSend}>Send</button>
    </div>
  );
}

export default ChatBot;
