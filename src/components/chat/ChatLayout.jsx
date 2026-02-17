import ContactsList from "./ContactsList";
import ChatWindow from "./ChatWindow";
import { useState } from "react";

const ChatLayout = () => {
  const [activeChat, setActiveChat] = useState(null);

  return (
    <div className="d-flex" style={{ height: "80vh" }}>
      <ContactsList setActiveChat={setActiveChat} />
      <ChatWindow activeChat={activeChat} />
    </div>
  );
};

export default ChatLayout;
