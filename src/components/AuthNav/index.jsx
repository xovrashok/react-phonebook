import { NavLink } from "react-router-dom";

const AuthNav = () => {
  const getLinkClass = ({ isActive }) =>
    `px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
      isActive
        ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
        : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/60"
    }`;

  return (
    <div className="flex items-center gap-2">
      <NavLink to="/register" className={getLinkClass}>
        Register
      </NavLink>
      <NavLink to="/login" className={getLinkClass}>
        Log In
      </NavLink>
    </div>
  );
};

export default AuthNav;
