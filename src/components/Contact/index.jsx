import { useState } from "react";
import { useDispatch } from "react-redux";
import { deleteContact, editContact } from "../../redux/contacts/operations";
import toast from "react-hot-toast";
import ConfirmModal from "../ConfirmModal";
import EditContactModal from "../EditContactModal";

const Contact = ({ id, name, number, category = "work" }) => {
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [editModalIsOpen, setEditModalIsOpen] = useState(false);
  const dispatch = useDispatch();
  const avatarLetter = name ? name.charAt(0).toUpperCase() : "?";

  const categoryStyles = {
    work: "bg-slate-800/60 text-slate-300 border-slate-700/60",
    personal: "bg-emerald-950/40 text-emerald-400 border-emerald-800/40",
    lead: "bg-amber-950/40 text-amber-400 border-amber-800/40",
  };

  const notify = () => toast.error(`Contact ${name} deleted`);

  const handleEdit = (updatedData) => {
    dispatch(editContact(updatedData));
    setEditModalIsOpen(false);
  };

  const handleDelete = () => {
    dispatch(deleteContact(id));
    notify();
    setModalIsOpen(false);
  };

  return (
    <div className="flex items-center justify-between gap-4 p-4 bg-slate-900/80 border border-slate-800 rounded-xl hover:border-slate-700 transition-colors group shadow-sm">
      <div className="flex items-center gap-3.5 min-w-0">
        <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0 text-slate-200 font-semibold text-sm">
          {avatarLetter}
        </div>

        <div className="flex flex-col min-w-0">
          <div className="flex items-center gap-2">
            <h4 className="text-sm font-semibold text-slate-100 truncate">
              {name}
            </h4>
            <span
              className={`text-[10px] uppercase font-semibold px-2 py-0.5 rounded-md border tracking-wider ${
                categoryStyles[category] || categoryStyles.work
              }`}
            >
              {category}
            </span>
          </div>

          <div className="flex items-center gap-1.5 mt-1 text-xs text-slate-400">
            <svg
              className="w-3.5 h-3.5 text-slate-500 shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>
            <span className="truncate">{number}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1 shrink-0">
        <button
          onClick={() => setEditModalIsOpen(true)}
          title="Edit contact"
          className="p-2 text-slate-500 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-lg transition-colors cursor-pointer"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
            />
          </svg>
        </button>

        <button
          onClick={() => setModalIsOpen(true)}
          title="Delete contact"
          className="p-2 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors cursor-pointer"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </button>
      </div>

      <EditContactModal
        isOpen={editModalIsOpen}
        onRequestClose={() => setEditModalIsOpen(false)}
        id={id}
        name={name}
        number={number}
        category={category}
        handleEdit={handleEdit}
        handleCancel={() => setEditModalIsOpen(false)}
      />

      <ConfirmModal
        isOpen={modalIsOpen}
        onRequestClose={() => setModalIsOpen(false)}
        name={name}
        handleDelete={handleDelete}
        handleCancel={() => setModalIsOpen(false)}
      />
    </div>
  );
};

export default Contact;
