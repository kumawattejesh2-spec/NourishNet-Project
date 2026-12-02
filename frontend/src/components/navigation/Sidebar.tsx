import { NavLink, useNavigate } from "react-router-dom";
import { LogOut, PanelLeftClose, PanelLeftOpen, X } from "lucide-react";
import { roleNavigation } from "../../constants/navigation";
import { Role, useAuth } from "../../app/AuthContext";
import { NourishNetLogo } from "../shared/NourishNetLogo";

export function Sidebar({
  role,
  collapsed = false,
  onToggleCollapse,
  mobileOpen = false,
  onCloseMobile
}: {
  role: Role;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-[#173D30]/40 backdrop-blur-xs z-40 lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 bg-white border-r border-[#E2EAE3] flex flex-col transition-all duration-200 ${
          collapsed ? "lg:w-20" : "lg:w-64"
        } w-64 ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        <div className="px-4 py-5 flex items-center justify-between border-b border-[#F0F4F0]">
          <NavLink to="/" className="overflow-hidden">
            <NourishNetLogo variant={collapsed ? "icon" : "horizontal"} theme="light" />
          </NavLink>

          {onToggleCollapse && (
            <button
              type="button"
              onClick={onToggleCollapse}
              className="hidden lg:grid place-items-center w-8 h-8 rounded-lg text-[#5F6F66] hover:bg-[#EAF2E9] hover:text-[#245B45] transition"
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {collapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
            </button>
          )}

          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              className="lg:hidden grid place-items-center w-8 h-8 rounded-lg text-[#5F6F66] hover:bg-[#EAF2E9]"
              aria-label="Close sidebar"
            >
              <X size={18} />
            </button>
          )}
        </div>

        <div className="px-4 pt-4 pb-2">
          {!collapsed && (
            <p className="text-[10px] font-extrabold tracking-widest uppercase text-[#7B857D] px-2">
              {role === "super_admin" ? "Super Admin Portal" : role === "mess_admin" ? "Mess Admin Portal" : "Student Portal"}
            </p>
          )}
        </div>

        <nav className="flex-1 px-3 space-y-1 overflow-y-auto" aria-label="Admin Navigation">
          {roleNavigation[role].map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/admin"}
              onClick={onCloseMobile}
              title={collapsed ? item.label : undefined}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  collapsed ? "justify-center" : ""
                } ${
                  isActive
                    ? "bg-[#EAF2E9] text-[#173D30] shadow-2xs"
                    : "text-[#5F6F66] hover:bg-[#F5F9F5] hover:text-[#245B45]"
                }`
              }
            >
              <item.icon size={17} className="shrink-0" />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="p-3 border-t border-[#E2EAE3] space-y-2">
          <div className={`flex items-center gap-2.5 px-2 py-1.5 ${collapsed ? "justify-center" : ""}`}>
            <div className="w-8 h-8 rounded-full bg-[#EAF2E9] text-[#245B45] grid place-items-center text-xs font-extrabold shrink-0">
              MA
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#173D30] truncate">{user?.name || "Mess Administrator"}</p>
                <p className="text-[10px] text-[#7B857D] truncate">JKLU Central Mess</p>
              </div>
            )}
          </div>
          <button
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-[#5F6F66] hover:bg-red-50 hover:text-red-700 transition ${
              collapsed ? "justify-center" : ""
            }`}
            onClick={handleLogout}
            type="button"
          >
            <LogOut size={15} />
            {!collapsed && <span>Sign out</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
