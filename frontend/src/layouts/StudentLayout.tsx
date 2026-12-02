import { useState } from "react";
import { Outlet, Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, X, CalendarDays, LogIn, LogOut, SlidersHorizontal, User } from "lucide-react";
import { useAuth } from "../app/AuthContext";
import { NourishNetLogo } from "../components/shared/NourishNetLogo";

export function StudentLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const todayShort = new Date().toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short"
  });

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium px-3 py-2 rounded-xl transition-colors ${
      isActive ? "bg-[#EAF2E9] text-[#123B2A] font-semibold" : "text-[#4D5D54] hover:text-[#16865A] hover:bg-[#F2F6F2]"
    }`;

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8F3] text-[#26352D]">
      <header className="sticky top-0 z-40 border-b border-[#E2EAE3] bg-white/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link to="/">
              <NourishNetLogo variant="horizontal" theme="light" />
            </Link>
            <span className="hidden sm:inline-flex items-center text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#EAF2E9] text-[#16865A]">
              Student Portal
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-1" aria-label="Student Portal Navigation">
            <NavLink to="/student" end className={linkClass}>
              Overview
            </NavLink>
            <NavLink to="/student/menu" className={linkClass}>
              Today’s Menu
            </NavLink>
            <NavLink to="/student/weekly-menu" className={linkClass}>
              Weekly Menu
            </NavLink>
            <NavLink to="/student/feedback" className={linkClass}>
              Rate & Feedback
            </NavLink>
            <NavLink to="/student/preferences" className={linkClass}>
              Preferences
            </NavLink>
          </nav>

          <div className="hidden md:flex items-center gap-2.5">
            <span className="text-xs font-medium text-[#5F6F66] px-2.5 py-1.5 rounded-lg bg-[#F7F8F3] border border-[#E2EAE3]">
              {todayShort}
            </span>
            {user ? (
              <div className="flex items-center gap-2">
                <Link
                  to="/student/profile"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#123B2A] bg-[#EAF2E9] hover:bg-[#dcecdf] px-3 py-1.5 rounded-xl border border-[#d1e5d5] transition"
                >
                  <User size={13} /> {user.name.split(" ")[0]}
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#5F6F66] hover:text-red-700 px-2.5 py-1.5 rounded-xl border border-[#E2EAE3] hover:bg-red-50 transition"
                >
                  <LogOut size={13} /> Sign Out
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-[#123B2A] hover:bg-[#16865A] px-3.5 py-1.5 rounded-xl transition"
              >
                <LogIn size={13} /> Sign In
              </Link>
            )}
          </div>

          <button
            type="button"
            className="md:hidden p-2 rounded-lg border border-[#E2EAE3] bg-white"
            aria-label="Toggle student navigation"
            onClick={() => setMobileOpen(o => !o)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-[#E2EAE3] bg-white px-4 py-3 flex flex-col gap-1.5">
            <NavLink to="/student" end onClick={() => setMobileOpen(false)} className={linkClass}>
              Overview
            </NavLink>
            <NavLink to="/student/menu" onClick={() => setMobileOpen(false)} className={linkClass}>
              Today’s Menu
            </NavLink>
            <NavLink to="/student/weekly-menu" onClick={() => setMobileOpen(false)} className={linkClass}>
              <span className="inline-flex items-center gap-1.5"><CalendarDays size={14} /> Weekly Menu</span>
            </NavLink>
            <NavLink to="/student/feedback" onClick={() => setMobileOpen(false)} className={linkClass}>
              Rate & Feedback
            </NavLink>
            <NavLink to="/student/preferences" onClick={() => setMobileOpen(false)} className={linkClass}>
              <span className="inline-flex items-center gap-1.5"><SlidersHorizontal size={14} /> Preferences</span>
            </NavLink>
            <div className="pt-2 border-t border-[#E2EAE3] flex items-center justify-between">
              {user ? (
                <>
                  <Link to="/student/profile" onClick={() => setMobileOpen(false)} className="text-xs font-bold text-[#123B2A]">
                    {user.name}
                  </Link>
                  <button type="button" onClick={handleLogout} className="text-xs font-semibold text-red-700">
                    Sign Out
                  </button>
                </>
              ) : (
                <Link to="/login" onClick={() => setMobileOpen(false)} className="text-xs font-bold text-[#16865A]">
                  Sign In to Demo Account →
                </Link>
              )}
            </div>
          </div>
        )}
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>

      <footer className="border-t border-[#E2EAE3] bg-white py-5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#6B7A70]">
          <span>NourishNet Student Portal · Demo Mode · 30 Nov – 06 Dec 2026 Schedule</span>
          <div className="flex items-center gap-4">
            <Link to="/student/preferences" className="hover:text-[#16865A] font-medium">Food Preferences</Link>
            <Link to="/student/activity" className="hover:text-[#16865A] font-medium">My Activity</Link>
            <Link to="/login" className="hover:text-[#16865A] font-medium">Portal Sign In</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
