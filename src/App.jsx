import { useState, useEffect } from "react";
import { nanoid } from "nanoid";
import "./App.css";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import SearchBox from "./components/SearchBox";

function App() {
  const [contacts, setContacts] = useState(() => {
    const savedData = localStorage.getItem("contacts");
    return savedData ? JSON.parse(savedData) : [];
  });

  const [filter, setFilter] = useState("");

  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts]);

  const initialValues = {
    name: "",
    number: "",
  };

  const handleSubmit = (values, actions) => {
    const newContact = {
      id: nanoid(),
      name: values.name,
      number: values.number,
    };
    setContacts((prev) => [...prev, newContact]);
    actions.resetForm();
  };

  const handleDelete = (id) => {
    setContacts((prev) => prev.filter((contact) => contact.id !== id));
  };

  const handleChange = (e) => {
    setFilter(e.target.value);
  };

  const visibleContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(filter.toLowerCase()),
  );

  return (
    <>
      <ContactForm initialValues={initialValues} onSubmit={handleSubmit} />
      <SearchBox value={filter} onChange={handleChange} />
      {contacts && (
        <ContactList contacts={visibleContacts} onDelete={handleDelete} />
      )}
    </>
  );
}

export default App;
