import { createContext, useState } from "react";

export const MessagesContext = createContext();

export const MessagesProvider = ({ children }) => {
  const [messages, setMessages] = useState({});

  const sendMessage = (contactId, text) => {
    if (!text) return;

    setMessages((prev) => ({
      ...prev,
      [contactId]: [...(prev[contactId] || []), { text, sender: "me" }],
    }));

    // fake reply
    setTimeout(() => {
      const sendMessage = (chatId, text, sender = "me") => {
        setMessages((prev) => ({
          ...prev,
          [chatId]: [...(prev[chatId] || []), { sender, text }],
        }));
      };
    }, 1000);
  };

  return (
    <MessagesContext.Provider value={{ messages, sendMessage }}>
      {children}
    </MessagesContext.Provider>
  );
};
