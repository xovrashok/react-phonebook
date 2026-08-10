const SearchBox = ({ value, onChange }) => {
  return (
    <div className="flex flex-col w-max ml-4 mb-5">
      <p className="text-left">Find contacts by name</p>
      <input
        type="text"
        className="w-xs px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={value}
        onChange={onChange}
      />
    </div>
  );
};

export default SearchBox;
