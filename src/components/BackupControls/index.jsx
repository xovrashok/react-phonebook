import { useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addContact } from "../../redux/contacts/operations";
import toast from "react-hot-toast";

const BackupControls = () => {
  const contacts = useSelector((state) => state.contacts.items);
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);

  const handleExport = () => {
    if (contacts.length === 0) {
      toast.error("No contacts to export!");
      return;
    }

    const dataStr =
      "data:text/json;charset=utf-8," +
      encodeURIComponent(JSON.stringify(contacts, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute(
      "download",
      `phonebook-backup-${new Date().toISOString().slice(0, 10)}.json`,
    );
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    toast.success("Contacts exported successfully!");
  };

  const handleImport = (event) => {
    const fileReader = new FileReader();
    const file = event.target.files[0];

    if (!file) return;

    fileReader.readAsText(file, "UTF-8");
    fileReader.onload = async (e) => {
      try {
        const parsedContacts = JSON.parse(e.target.result);

        if (Array.isArray(parsedContacts)) {
          const loadingToast = toast.loading("Importing contacts to server...");

          let successCount = 0;
          for (const item of parsedContacts) {
            const newContact = {
              name: item.name || "Unnamed",
              number: item.number || "",
              category: item.category || "work",
            };

            try {
              await dispatch(addContact(newContact)).unwrap();
              successCount += 1;
            } catch (err) {
              console.error("Failed to import contact:", item, err);
            }
          }

          toast.dismiss(loadingToast);
          toast.success(`Successfully imported ${successCount} contacts!`);
        } else {
          toast.error("Invalid JSON format. Expected an array of contacts.");
        }
      } catch (error) {
        toast.error("Error reading JSON file.", error);
      }
    };

    event.target.value = "";
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={handleExport}
        className="px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 rounded-xl transition-colors cursor-pointer flex items-center gap-1.5"
      >
        <svg
          className="w-3.5 h-3.5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
          />
        </svg>
        Export JSON
      </button>

      <button
        onClick={() => fileInputRef.current?.click()}
        className="px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 rounded-xl transition-colors cursor-pointer flex items-center gap-1.5"
      >
        <svg
          className="w-3.5 h-3.5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
          />
        </svg>
        Import JSON
      </button>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleImport}
        accept=".json"
        className="hidden"
      />
    </div>
  );
};

export default BackupControls;
