import { Link } from "react-router-dom";
import { User, Mail, Building2, GraduationCap, SlidersHorizontal } from "lucide-react";
import { useAuth } from "../../../../app/AuthContext";
import { PageTransition } from "../../../../components/motion/MotionPrimitives";

export function ProfilePage() {
  const { user } = useAuth();

  return (
    <PageTransition className="max-w-3xl space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-[#16865A]">STUDENT ACCOUNT</p>
        <h1 className="font-['Manrope'] font-extrabold text-3xl text-[#123B2A] mt-1">My Profile</h1>
      </div>

      {!user ? (
        <div className="bg-white border border-[#E2EAE3] rounded-2xl p-8 text-center space-y-3">
          <p className="text-sm text-[#5F6F66]">You are currently browsing the Student Portal as a guest.</p>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 bg-[#123B2A] hover:bg-[#16865A] text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition"
          >
            Sign In with Demo Student Account
          </Link>
        </div>
      ) : (
        <div className="bg-white border border-[#E2EAE3] rounded-2xl p-6 space-y-5">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#EAF3EC] text-[#123B2A] grid place-items-center font-['Manrope'] font-extrabold text-xl">
              {user.name.charAt(0)}
            </div>
            <div>
              <h2 className="font-['Manrope'] font-bold text-xl text-[#123B2A]">{user.name}</h2>
              <p className="text-xs font-bold uppercase tracking-wider text-[#16865A]">
                {user.role.replace("_", " ")} · Demo Account
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#F0F4F0] text-sm">
            <div className="flex items-center gap-2.5 text-[#4D5D54]">
              <Mail size={16} className="text-[#16865A]" />
              <span>{user.email}</span>
            </div>
            <div className="flex items-center gap-2.5 text-[#4D5D54]">
              <User size={16} className="text-[#16865A]" />
              <span>ID: {user.studentId || "2024BTECH042"}</span>
            </div>
            <div className="flex items-center gap-2.5 text-[#4D5D54]">
              <GraduationCap size={16} className="text-[#16865A]" />
              <span>Course: {user.course || "B.Tech CSE"}</span>
            </div>
            <div className="flex items-center gap-2.5 text-[#4D5D54]">
              <Building2 size={16} className="text-[#16865A]" />
              <span>Hostel: {user.hostel || "Hostel Aravali"}</span>
            </div>
          </div>

          <div className="pt-3 border-t border-[#F0F4F0] flex flex-wrap gap-3">
            <Link
              to="/student/preferences"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#EAF3EC] text-[#123B2A] text-xs font-bold hover:bg-[#dcecdf] transition"
            >
              <SlidersHorizontal size={14} /> Manage Food Preferences
            </Link>
            <Link
              to="/student/activity"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#E2EAE3] text-[#4D5D54] text-xs font-bold hover:bg-[#F7F8F3] transition"
            >
              View Feedback History
            </Link>
          </div>
        </div>
      )}
    </PageTransition>
  );
}
