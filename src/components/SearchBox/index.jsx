import { useSelector, useDispatch } from "react-redux";
import { changeFilter, changeCategory } from "../../redux/filters/slice";
import BackupControls from "../BackupControls";

const SearchBox = () => {
  const dispatch = useDispatch();
  const filter = useSelector((state) => state.filters.name);
  const selectedCategory = useSelector((state) => state.filters.category);

  const categories = [
    { id: "all", label: "All" },
    { id: "work", label: "Work" },
    { id: "personal", label: "Personal" },
    { id: "lead", label: "Lead" },
  ];

  return (
    <div className="w-full max-w-md mb-8 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center justify-between gap-4 mb-4">
          <BackupControls />
        </div>
        <label
          htmlFor="search-contacts"
          className="text-xs font-semibold tracking-wider text-slate-300 uppercase"
        >
          Search Directory
        </label>
        {filter && (
          <span className="text-[11px] font-medium text-slate-500">
            Filtering...
          </span>
        )}
      </div>

      <div className="relative flex items-center">
        <div className="absolute left-3.5 text-slate-500 pointer-events-none">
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
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>

        <input
          id="search-contacts"
          type="text"
          placeholder="Filter by name..."
          className="w-full pl-10 pr-9 py-2.5 bg-slate-950/80 border border-slate-800 rounded-xl text-slate-100 text-sm placeholder-slate-600 focus:outline-none focus:border-slate-500 transition-colors"
          value={filter}
          onChange={(e) => dispatch(changeFilter(e.target.value))}
        />

        {filter && (
          <button
            type="button"
            onClick={() => dispatch(changeFilter(""))}
            className="absolute right-3 text-slate-500 hover:text-slate-300 transition-colors cursor-pointer"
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
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        )}
      </div>

      <div className="flex items-center gap-1.5 pt-1">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => dispatch(changeCategory(cat.id))}
            className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              selectedCategory === cat.id
                ? "bg-slate-100 text-slate-950 font-semibold"
                : "bg-slate-900/60 text-slate-400 hover:text-slate-200 border border-slate-800/80"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchBox;
