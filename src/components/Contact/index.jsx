const Contact = ({ name, number, onDelete }) => {
  return (
    <div className="flex items-center justify-between gap-5 p-4 rounded-md border border-white w-full">
      <div className="flex flex-col items-start">
        <p>{name}</p>
        <p>{number}</p>
      </div>
      <button
        onClick={onDelete}
        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors cursor-pointer"
      >
        Delete
      </button>
    </div>
  );
};

export default Contact;
