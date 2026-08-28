import Contact from "../Contact";
import { useSelector } from "react-redux";

const ContactList = () => {
  const contacts = useSelector((state) => state.contacts.items);
  const filter = useSelector((state) => state.filters.name);
  const categoryFilter = useSelector((state) => state.filters.category);

  const visibleContacts = contacts.filter((contact) => {
    const matchesName = contact.name
      .toLowerCase()
      .includes(filter.toLowerCase());

    const matchesCategory =
      categoryFilter === "all" || contact.category === categoryFilter;

    return matchesName && matchesCategory;
  });

  return (
    <div className="w-full max-w-4xl">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
          Directory Entries
        </h3>
        <span className="text-xs text-slate-500 font-medium">
          Total: {visibleContacts.length}
        </span>
      </div>

      {visibleContacts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {visibleContacts.map((contact) => (
            <Contact
              key={contact.id}
              id={contact.id}
              name={contact.name}
              number={contact.number}
              category={contact.category}
            />
          ))}
        </div>
      ) : (
        <div className="py-12 text-center bg-slate-900/40 border border-slate-800/60 rounded-xl">
          <svg
            className="w-10 h-10 mx-auto text-slate-600 mb-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
          <p className="text-sm font-medium text-slate-400">
            No contacts found
          </p>
          <p className="text-xs text-slate-600 mt-1">
            Add a new contact or try adjusting your search criteria
          </p>
        </div>
      )}
    </div>
  );
};

export default ContactList;
