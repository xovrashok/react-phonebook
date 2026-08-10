import Contact from "../Contact";

const ContactList = ({ contacts, onDelete }) => {
  return (
    <>
      {contacts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
          {contacts.map((contact) => (
            <Contact
              key={contact.id}
              name={contact.name}
              number={contact.number}
              onDelete={() => onDelete(contact.id)}
            />
          ))}
        </div>
      ) : (
        <p className="text-gray-400 text-lg mt-6 ml-4 text-left">
          No contacts in phonebook
        </p>
      )}
    </>
  );
};

export default ContactList;
