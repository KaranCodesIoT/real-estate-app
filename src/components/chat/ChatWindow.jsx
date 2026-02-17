import { useState, useContext } from "react";
import axios from "axios";
import { MessagesContext } from "../../context/MessagesContext";
import { JobsContext } from "../../context/JobsContext";

const ChatWindow = ({ activeChat }) => {
  const { latestJob } = useContext(JobsContext);
  const { messages, sendMessage } = useContext(MessagesContext);

  const [input, setInput] = useState("");
  const [loadingAI, setLoadingAI] = useState(false);

  if (!activeChat) return <div className="p-4">Select a chat</div>;

  const chatMessages = messages[activeChat.id] || [];

  /*
  -------------------------
  NORMAL MESSAGE
  -------------------------
  */
  const handleSend = () => {
    if (!input.trim()) return;

    sendMessage(activeChat.id, input, "me");
    setInput("");
  };

  /*
  -------------------------
  AI MESSAGE GENERATOR
  -------------------------
  */
  const handleAISend = async (customPrompt = null) => {
    const messageText = customPrompt || input;

    if (!messageText.trim()) return;

    try {
      setLoadingAI(true);

      const res = await axios.post(
        "http://localhost:5000/ai/generate-job",
        {
          title: "Hiring Assistant",
          category: "Chat Assistant",
          location: latestJob?.location || "",
          budget: latestJob?.budget || "",
          description: `
You are InfraLink hiring assistant.

Client is chatting with: ${activeChat.name}
Professional role: ${activeChat.role}

Job Context:
Title: ${latestJob?.title || "Not provided"}
Location: ${latestJob?.location || "Not provided"}
Budget: ${latestJob?.budget || "Not provided"}
Description: ${latestJob?.description || "Not provided"}

User wants help writing:
${messageText}

Generate a short professional hiring message.
`,
        }
      );

      sendMessage(activeChat.id, res.data.result, "ai");
      setInput("");
    } catch (err) {
      console.log("AI error:", err);
    } finally {
      setLoadingAI(false);
    }
  };

  return (
    <div className="flex-grow-1 d-flex flex-column">
      <div className="p-3 border-bottom">
        <strong>{activeChat.name}</strong>
      </div>

      {/* AI SUGGESTION BUTTONS */}
      <div className="px-3 pb-2 d-flex gap-2">
        <button
          className="btn btn-sm btn-outline-secondary"
          onClick={() => handleAISend("Ask about project timeline")}
        >
          Ask Timeline
        </button>

        <button
          className="btn btn-sm btn-outline-secondary"
          onClick={() => handleAISend("Ask about availability")}
        >
          Ask Availability
        </button>

        <button
          className="btn btn-sm btn-outline-secondary"
          onClick={() => handleAISend("Discuss budget politely")}
        >
          Discuss Budget
        </button>
      </div>

      {/* CHAT AREA */}
      <div className="flex-grow-1 p-3">
        {chatMessages.map((msg, i) => (
          <div
            key={i}
            className={`d-flex mb-2 ${
              msg.sender === "me" ? "justify-content-end" : ""
            }`}
          >
            <div
              className={`p-2 rounded ${
                msg.sender === "me"
                  ? "bg-dark text-white"
                  : "bg-light"
              }`}
              style={{ maxWidth: "60%" }}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {loadingAI && (
          <div className="text-muted">InfraLink AI is typing...</div>
        )}
      </div>

      {/* INPUT AREA */}
      <div className="p-3 border-top d-flex">
        <input
          className="form-control me-2"
          placeholder="Type message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button
          className="btn btn-outline-primary me-2"
          onClick={() => handleAISend()}
          disabled={loadingAI}
        >
          AI
        </button>

        <button className="btn btn-dark" onClick={handleSend}>
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatWindow;
