import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../redux/auth/operations";
import { selectUser } from "../../redux/auth/selectors";

const UserMenu = () => {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);

  return (
    <div className="flex items-center gap-4">
      <p className="text-sm font-medium text-slate-300">
        Welcome, <span className="text-indigo-400">{user.name}</span>!
      </p>
      <button
        type="button"
        onClick={() => dispatch(logout())}
        className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-slate-100 border border-slate-700/60 rounded-lg text-xs font-semibold transition-all active:scale-[0.98]"
      >
        Logout
      </button>
    </div>
  );
};

export default UserMenu;
