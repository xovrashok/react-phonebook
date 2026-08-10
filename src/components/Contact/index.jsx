const Contact = ({ name, number, onDelete }) => {
  return (
    <div className="flex items-center justify-between gap-5 p-4 rounded-md border border-white w-full">
      <div className="flex flex-col items-start gap-3">
        <div className="flex items-end gap-2">
          <img
            src="https://img.icons8.com/?size=100&id=ywULFSPkh4kI&format=png&color=ffffff"
            width="25"
            alt="Contact icon"
          />
          <p className="font-medium">{name}</p>
        </div>

        <div className="flex items-center gap-2">
          <img
            src="https://img.icons8.com/?size=100&id=9730&format=png&color=ffffff"
            width="20"
            alt="Phone icon"
          />
          <p className="text-gray-300">{number}</p>
        </div>
      </div>
      <button
        onClick={onDelete}
        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors cursor-pointer shrink-0"
      >
        Delete
      </button>
    </div>
  );
};

export default Contact;
