import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectIsLoggedIn } from "../../redux/auth/selectors";

const Navigation = () => {
  const loggedIn = useSelector(selectIsLoggedIn);

  const getLinkClass = ({ isActive }) =>
    `px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? "bg-slate-800 text-slate-100 border border-slate-700/60"
        : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/60"
    }`;

  return (
    <nav className="flex items-center gap-2">
      <NavLink to="/" className={getLinkClass}>
        Home
      </NavLink>
      {loggedIn && (
        <NavLink to="/contacts" className={getLinkClass}>
          Contacts
        </NavLink>
      )}
    </nav>
  );
};

export default Navigation;
