import { Link } from "react-router-dom";
import { ExternalLink, ShieldCheck, Menu } from "lucide-react";
import { useAuth } from "../../app/AuthContext";

export function Topbar({ onOpenMobile }: { onOpenMobile?: () => void }) {
  const { user } = useAuth();
  return (
    <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-md border-b border-[#E2EAE3] flex items-center justify-between px-4 sm:px-6 lg:px-8 gap-4">
      <div className="flex items-center gap-3 min-w-0">
        {onOpenMobile && (
          <button
            type="button"
            onClick={onOpenMobile}
            className="lg:hidden p-2 rounded-lg border border-[#E2EAE3] text-[#26352D]"
            aria-label="Open admin menu"
          >
            <Menu size={18} />
          </button>
        )}
        <div className="text-xs text-[#7B857D] truncate">
          JK Lakshmipat University, Jaipur ·{" "}
          <b className="text-[#173D30]">
            {user?.role === "super_admin" ? "Platform Super Admin" : "Mess Administration"}
          </b>
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <Link
          to="/student"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#DCE6DE] text-xs font-semibold text-[#245B45] hover:bg-[#EAF2E9] transition"
        >
          <ExternalLink size={13} /> <span className="hidden sm:inline">View Student Portal</span>
        </Link>
        <div className="inline-flex items-center gap-2 text-xs font-bold text-[#173D30]">
          <div className="w-8 h-8 rounded-full bg-[#EAF2E9] text-[#245B45] grid place-items-center">
            <ShieldCheck size={14} />
          </div>
          <span className="hidden sm:inline">{user?.name || "Mess Admin"}</span>
        </div>
      </div>
    </header>
  );
}
