import React, { useState } from "react";
import "./App.css";

function App() {
  // Chats list with messages inside each group
  const [chats, setChats] = useState([
    {
      id: 1,
      name: "newChat",
      messages: [
        { id: 1, sender: "a", text: "okay", time: "11:41:26 PM" },
        { id: 2, sender: "a", text: "hlo", time: "11:48:03 PM" },
        { id: 3, sender: "Siri", text: "oh then how is your day going", time: "11:56:46 PM" },
        { id: 4, sender: "Siri", text: "hlo", time: "12:08:31 AM" },
      ],
    },
  ]);

  const [activeChatId, setActiveChatId] = useState(1);
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");

  const activeChat = chats.find((chat) => chat.id === activeChatId);

  // Send message in active chat
  const sendMessage = (e) => {
    e.preventDefault();
    if (input.trim() === "") return;

    const newMessage = {
      id: Date.now(),
      sender: "Mahesh", // can make dynamic later
      text: input,
      time: new Date().toLocaleTimeString(),
    };

    setChats(
      chats.map((chat) =>
        chat.id === activeChatId
          ? { ...chat, messages: [...chat.messages, newMessage] }
          : chat
      )
    );

    setInput("");
  };

  // Filter messages by search
  const filteredMessages = activeChat.messages.filter((msg) =>
    msg.text.toLowerCase().includes(search.toLowerCase())
  );

  // Create new group
  const createNewGroup = () => {
    const name = prompt("Enter group chat name:");
    if (!name) return;
    const newChat = { id: Date.now(), name, messages: [] };
    setChats([...chats, newChat]);
    setActiveChatId(newChat.id);
  };

  return (
    <div className="chat-app">
      {/* Sidebar */}
      <div className="sidebar">
        <h3>My Chats</h3>
        <button className="new-group" onClick={createNewGroup}>
          New Group Chat +
        </button>
        <div className="chat-list">
          {chats.map((chat) => (
            <div
              key={chat.id}
              className={`chat-item ${chat.id === activeChatId ? "active" : ""}`}
              onClick={() => setActiveChatId(chat.id)}
            >
              {chat.name}
            </div>
          ))}
        </div>
      </div>

      {/* Chat Window */}
      <div className="chat-window">
        {/* Header */}
        <div className="chat-header">
          <h2>{activeChat.name} 👁</h2>
          <input
            className="search"
            placeholder="Search messages..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="quick-replies">
            <button onClick={() => setInput("Okay")}>Okay</button>
            <button onClick={() => setInput("Thank you")}>Thank you</button>
            <button onClick={() => setInput("Sure")}>Sure</button>
            <button onClick={() => setInput("🔥")}>🔥</button>
          </div>
        </div>

        {/* Messages */}
        <div className="chat-messages">
          {filteredMessages.map((msg) => (
            <div
              key={msg.id}
              className={`message ${msg.sender === "Mahesh" ? "sent" : "received"}`}
            >
              <div className="bubble">
                <strong>{msg.sender}</strong>
                <p>{search ? highlightText(msg.text, search) : msg.text}</p>
                <span className="time">{msg.time}</span>
              </div>
            </div>
          ))}
          {filteredMessages.length === 0 && (
            <p style={{ textAlign: "center", color: "#888" }}>No messages found</p>
          )}
        </div>

        {/* Input */}
        <form className="chat-input" onSubmit={sendMessage}>
          <input
            type="text"
            placeholder="Enter a message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit">Send</button>
        </form>
      </div>
    </div>
  );
}

// Highlight matched search text
function highlightText(text, search) {
  const parts = text.split(new RegExp(`(${search})`, "gi"));
  return parts.map((part, i) =>
    part.toLowerCase() === search.toLowerCase() ? (
      <mark key={i} style={{ backgroundColor: "yellow" }}>
        {part}
      </mark>
    ) : (
      part
    )
  );
}

export default App;
