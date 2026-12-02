import { useState } from "react";
import { ArrowRight, Mail, Lock, Eye, EyeOff, ShieldCheck, GraduationCap, Crown, Sparkles } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import { Role, useAuth } from "../../app/AuthContext";

export function LoginPage() {
  const { login, demoLogin } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [busyRole, setBusyRole] = useState<string | null>(null);

  const redirectForRole = (role: Role) => {
    if (role === "super_admin") navigate("/super");
    else if (role === "mess_admin") navigate("/admin");
    else navigate("/student");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setBusyRole("form");
    try {
      const user = await login(email.trim(), password);
      redirectForRole(user.role);
    } catch (err: any) {
      setError(err?.message || "Invalid email or password.");
    } finally {
      setBusyRole(null);
    }
  };

  const handleDemoQuickLogin = async (role: Role) => {
    setError("");
    setBusyRole(role);
    try {
      const user = await demoLogin(role);
      redirectForRole(user.role);
    } catch (err: any) {
      setError(err?.message || "Could not sign in with demo account. Make sure the backend server is running.");
    } finally {
      setBusyRole(null);
    }
  };

  return (
    <div className="max-w-md w-full mx-auto bg-white border border-[#E2EAE3] rounded-2xl p-8 shadow-[0_18px_55px_rgba(18,59,42,0.08)]">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAF3EC] text-[#16865A] text-xs font-bold mb-4">
        <Sparkles size={13} />
        NOURISHNET DEMO PORTAL
      </div>

      <h1 className="font-['Manrope'] font-extrabold text-2xl text-[#123B2A] mb-1.5">
        Sign In to NourishNet
      </h1>
      <p className="text-sm text-[#5F6F66] mb-5">
        Access the Student Portal, Mess Administration, or Super Admin console.
      </p>

      {error && (
        <div className="mb-4 px-3.5 py-2.5 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-[#26352D] mb-1.5">
            Email Address
          </label>
          <div className="relative">
            <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7A8A80]" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@nourishnet.edu"
              className="w-full pl-10 pr-3.5 py-2.5 border border-[#D4DFD6] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#16865A]/25 focus:border-[#16865A]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#26352D] mb-1.5">
            Password
          </label>
          <div className="relative">
            <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7A8A80]" />
            <input
              type={showPassword ? "text" : "password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full pl-10 pr-10 py-2.5 border border-[#D4DFD6] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#16865A]/25 focus:border-[#16865A]"
            />
            <button
              type="button"
              onClick={() => setShowPassword(p => !p)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7A8A80] hover:text-[#123B2A]"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={busyRole !== null}
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#123B2A] hover:bg-[#16865A] text-white font-semibold text-sm transition disabled:opacity-60"
        >
          {busyRole === "form" ? "Signing in..." : "Sign In"}
          <ArrowRight size={16} />
        </button>
      </form>

      <div className="mt-6 pt-5 border-t border-[#E2EAE3]">
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#6E7D73] mb-3">
          One-Click Demo Mode Access
        </p>
        <div className="grid grid-cols-1 gap-2">
          <button
            type="button"
            disabled={busyRole !== null}
            onClick={() => handleDemoQuickLogin("student")}
            className="flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-[#D4DFD6] bg-[#F7F8F3] hover:bg-[#EAF3EC] text-left transition disabled:opacity-60"
          >
            <span className="flex items-center gap-2.5">
              <GraduationCap size={16} className="text-[#16865A]" />
              <span>
                <span className="block text-xs font-bold text-[#123B2A]">Demo Student</span>
                <span className="block text-[11px] text-[#5F6F66]">Aarav Sharma · student@nourishnet.edu</span>
              </span>
            </span>
            <span className="text-[11px] font-bold text-[#16865A]">{busyRole === "student" ? "..." : "Enter →"}</span>
          </button>

          <button
            type="button"
            disabled={busyRole !== null}
            onClick={() => handleDemoQuickLogin("mess_admin")}
            className="flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-[#D4DFD6] bg-[#F7F8F3] hover:bg-[#EAF3EC] text-left transition disabled:opacity-60"
          >
            <span className="flex items-center gap-2.5">
              <ShieldCheck size={16} className="text-[#123B2A]" />
              <span>
                <span className="block text-xs font-bold text-[#123B2A]">Demo Mess Admin</span>
                <span className="block text-[11px] text-[#5F6F66]">Chef Rajesh Kumar · admin@nourishnet.edu</span>
              </span>
            </span>
            <span className="text-[11px] font-bold text-[#123B2A]">{busyRole === "mess_admin" ? "..." : "Enter →"}</span>
          </button>

          <button
            type="button"
            disabled={busyRole !== null}
            onClick={() => handleDemoQuickLogin("super_admin")}
            className="flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-[#D4DFD6] bg-[#F7F8F3] hover:bg-[#EAF3EC] text-left transition disabled:opacity-60"
          >
            <span className="flex items-center gap-2.5">
              <Crown size={16} className="text-[#D6B36A]" />
              <span>
                <span className="block text-xs font-bold text-[#123B2A]">Demo Super Admin</span>
                <span className="block text-[11px] text-[#5F6F66]">Dr. Meera Nair · superadmin@nourishnet.edu</span>
              </span>
            </span>
            <span className="text-[11px] font-bold text-[#123B2A]">{busyRole === "super_admin" ? "..." : "Enter →"}</span>
          </button>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between text-xs text-[#5F6F66]">
        <Link to="/register" className="font-semibold text-[#16865A] hover:underline">
          New Student? Register
        </Link>
        <Link to="/student" className="font-semibold text-[#123B2A] hover:underline">
          Browse Menu as Guest →
        </Link>
      </div>
    </div>
  );
}
