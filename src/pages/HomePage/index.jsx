import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { selectIsLoggedIn, selectUser } from "../../redux/auth/selectors";

const HomePage = () => {
  const user = useSelector(selectUser);
  const isLoggedIn = useSelector(selectIsLoggedIn);

  return (
    <div className="min-h-[calc(100vh-80px)] bg-slate-950 text-slate-100 font-sans flex flex-col items-center justify-center p-4 sm:p-8 md:p-12">
      <div className="w-full max-w-4xl space-y-12">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-900 border border-slate-800 rounded-full">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">
              System Overview
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-100">
            Client Hub <span className="text-indigo-400">Directory</span>
          </h1>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Centralized management system for your workspace contacts, leads,
            and professional network.
          </p>
        </div>

        <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 sm:p-8 text-center backdrop-blur-sm shadow-xl">
          {!isLoggedIn ? (
            <div className="space-y-6 max-w-md mx-auto">
              <p className="text-slate-300 text-sm sm:text-base">
                Log in to the system to access the contact registry, filtering,
                and data import.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link
                  to="/login"
                  className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm rounded-lg transition-all shadow-lg shadow-indigo-600/20 active:scale-[0.98]"
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  className="px-6 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-medium text-sm rounded-lg transition-all active:scale-[0.98]"
                >
                  Register
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-6 max-w-md mx-auto">
              <p className="text-lg font-semibold text-slate-200">
                Welcome back,{" "}
                <span className="text-indigo-400">{user.name}</span>!
              </p>
              <Link
                to="/contacts"
                className="inline-block px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm rounded-lg transition-all shadow-lg shadow-indigo-600/20 active:scale-[0.98]"
              >
                Open Contacts Directory &rarr;
              </Link>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          <div className="bg-slate-900/40 border border-slate-800/60 p-5 rounded-xl space-y-2 hover:border-slate-700/80 transition-colors">
            <h2 className="text-base font-semibold text-slate-200">
              Category Management
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              Organize contacts into Work, Personal, and Lead categories for
              seamless navigation.
            </p>
          </div>

          <div className="bg-slate-900/40 border border-slate-800/60 p-5 rounded-xl space-y-2 hover:border-slate-700/80 transition-colors">
            <h2 className="text-base font-semibold text-slate-200">
              Data Portability
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              Export and import your entire directory in standard JSON format
              anytime.
            </p>
          </div>

          <div className="bg-slate-900/40 border border-slate-800/60 p-5 rounded-xl space-y-2 hover:border-slate-700/80 transition-colors">
            <h2 className="text-base font-semibold text-slate-200">
              Instant Search
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              Quickly filter through entries with real-time text search and
              category toggles.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
