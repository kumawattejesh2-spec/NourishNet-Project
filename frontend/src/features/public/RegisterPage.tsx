import { useState } from "react";
import { ArrowRight, Mail, Lock, User, Building2, GraduationCap } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../app/AuthContext";

export function RegisterPage() {
  const { registerStudent } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    studentId: "",
    course: "B.Tech CSE",
    hostel: "Hostel Aravali"
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await registerStudent(form);
      navigate("/student");
    } catch (err: any) {
      setError(err?.message || "Registration failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-md w-full mx-auto bg-white border border-[#E2EAE3] rounded-2xl p-8 shadow-[0_18px_55px_rgba(18,59,42,0.08)]">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAF3EC] text-[#16865A] text-xs font-bold mb-4">
        <GraduationCap size={14} />
        STUDENT REGISTRATION
      </div>
      <h1 className="font-['Manrope'] font-extrabold text-2xl text-[#123B2A] mb-1.5">Create Student Account</h1>
      <p className="text-sm text-[#5F6F66] mb-5">Save your food preferences and track your dining feedback.</p>

      {error && (
        <div className="mb-4 px-3.5 py-2.5 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div>
          <label className="block text-xs font-bold text-[#26352D] mb-1">Full Name</label>
          <div className="relative">
            <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7A8A80]" />
            <input
              type="text"
              required
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Priya Singh"
              className="w-full pl-10 pr-3.5 py-2 border border-[#D4DFD6] rounded-xl text-sm focus:outline-none focus:border-[#16865A]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#26352D] mb-1">Campus Email</label>
          <div className="relative">
            <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7A8A80]" />
            <input
              type="email"
              required
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              placeholder="priya@nourishnet.edu"
              className="w-full pl-10 pr-3.5 py-2 border border-[#D4DFD6] rounded-xl text-sm focus:outline-none focus:border-[#16865A]"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-[#26352D] mb-1">Student ID</label>
            <input
              type="text"
              value={form.studentId}
              onChange={e => setForm({ ...form, studentId: e.target.value })}
              placeholder="2026BTECH101"
              className="w-full px-3 py-2 border border-[#D4DFD6] rounded-xl text-sm focus:outline-none focus:border-[#16865A]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#26352D] mb-1">Hostel</label>
            <div className="relative">
              <Building2 size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7A8A80]" />
              <input
                type="text"
                value={form.hostel}
                onChange={e => setForm({ ...form, hostel: e.target.value })}
                className="w-full pl-8 pr-3 py-2 border border-[#D4DFD6] rounded-xl text-sm focus:outline-none focus:border-[#16865A]"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#26352D] mb-1">Password</label>
          <div className="relative">
            <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7A8A80]" />
            <input
              type="password"
              required
              minLength={6}
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              placeholder="Minimum 6 characters"
              className="w-full pl-10 pr-3.5 py-2 border border-[#D4DFD6] rounded-xl text-sm focus:outline-none focus:border-[#16865A]"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#123B2A] hover:bg-[#16865A] text-white font-semibold text-sm transition disabled:opacity-60"
        >
          {submitting ? "Creating Account..." : "Create Student Account"}
          <ArrowRight size={16} />
        </button>
      </form>

      <div className="mt-5 text-center text-xs text-[#5F6F66]">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-[#16865A] hover:underline">
          Sign In
        </Link>
      </div>
    </div>
  );
}
