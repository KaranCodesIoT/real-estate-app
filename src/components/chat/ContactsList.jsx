import professionals from "../../data/ProfessionalsData";

const ContactsList = ({ setActiveChat }) => {
  return (
    <div
      style={{
        width: "30%",
        borderRight: "1px solid #ddd",
        overflowY: "auto",
      }}
    >
      <h5 className="p-3">Messages</h5>

      {professionals.map((contact) => (
        <div
          key={contact.id}
          className="p-3 border-bottom d-flex justify-content-between"
          style={{ cursor: "pointer" }}
          onClick={() => setActiveChat(contact)}
        >
          {contact.name}
          <span className="badge bg-dark">1</span>
        </div>
      ))}
    </div>
  );
};

export default ContactsList;
