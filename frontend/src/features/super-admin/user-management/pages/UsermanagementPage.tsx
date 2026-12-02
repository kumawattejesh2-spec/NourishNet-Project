import { useState, useEffect } from "react";
import { Search, UserCheck, UserX, Plus } from "lucide-react";
import { apiRequest } from "../../../../api/client";
import { useToast } from "../../../../app/ToastContext";
import { PageTransition } from "../../../../components/motion/MotionPrimitives";

export function UsermanagementPage() {
  const { showToast } = useToast();
  const [users, setUsers] = useState<any[]>([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "DemoUser@123", role: "student" });

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const res = await apiRequest<{ success: boolean; data: { users: any[] } }>("/super/users");
      if (res.data?.users) setUsers(res.data.users);
    } catch (e: any) {
      showToast(e?.message || "Failed to load users", "error");
    }
  };

  const toggleStatus = async (id: string) => {
    try {
      await apiRequest(`/super/users/${id}/toggle`, { method: "PUT" });
      showToast("Account status updated.", "success");
      loadUsers();
    } catch {
      showToast("Failed to toggle status", "error");
    }
  };

  const changeRole = async (id: string, role: string) => {
    try {
      await apiRequest(`/super/users/${id}/role`, {
        method: "PUT",
        body: JSON.stringify({ role })
      });
      showToast("User role updated.", "success");
      loadUsers();
    } catch {
      showToast("Failed to update role", "error");
    }
  };

  const handleAddUser = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiRequest("/super/users", {
        method: "POST",
        body: JSON.stringify(form)
      });
      showToast(`Created account for ${form.name}.`, "success");
      setShowAdd(false);
      setForm({ name: "", email: "", password: "DemoUser@123", role: "student" });
      loadUsers();
    } catch (err: any) {
      showToast(err?.message || "Failed to create user", "error");
    }
  };

  const filtered = users.filter(u => {
    if (filter !== "all" && u.role !== filter) return false;
    if (search && !u.name.toLowerCase().includes(search.toLowerCase()) && !u.email.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <PageTransition className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#16865A]">PLATFORM ADMINISTRATION</p>
          <h1 className="font-['Manrope'] font-extrabold text-2xl sm:text-3xl text-[#123B2A] mt-1">User & Role Management</h1>
          <p className="text-sm text-[#5F6F66] mt-1">Manage student accounts, mess administrators, and role permissions.</p>
        </div>

        <button
          type="button"
          onClick={() => setShowAdd(s => !s)}
          className="inline-flex items-center gap-2 bg-[#123B2A] hover:bg-[#16865A] text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition"
        >
          <Plus size={15} /> {showAdd ? "Close Form" : "Add User"}
        </button>
      </div>

      {showAdd && (
        <form onSubmit={handleAddUser} className="bg-white border border-[#E2EAE3] rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
          <label className="block space-y-1">
            <span className="text-xs font-semibold">Full Name</span>
            <input
              type="text"
              required
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Kabir Joshi"
              className="w-full px-3 py-2 border border-[#D4DFD6] rounded-xl text-xs"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-xs font-semibold">Email</span>
            <input
              type="email"
              required
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              placeholder="kabir@nourishnet.edu"
              className="w-full px-3 py-2 border border-[#D4DFD6] rounded-xl text-xs"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-xs font-semibold">Role</span>
            <select
              value={form.role}
              onChange={e => setForm({ ...form, role: e.target.value })}
              className="w-full px-3 py-2 border border-[#D4DFD6] rounded-xl text-xs bg-white"
            >
              <option value="student">Student</option>
              <option value="mess_admin">Mess Admin</option>
              <option value="super_admin">Super Admin</option>
            </select>
          </label>
          <button type="submit" className="bg-[#123B2A] hover:bg-[#16865A] text-white text-xs font-semibold px-4 py-2.5 rounded-xl">
            Create Account
          </button>
        </form>
      )}

      <div className="bg-white border border-[#E2EAE3] rounded-2xl p-4 flex flex-wrap gap-3 items-center justify-between">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7A8A80]" />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border border-[#D4DFD6] rounded-xl text-xs"
          />
        </div>
        <select
          value={filter}
          onChange={e => setFilter(e.target.value)}
          className="px-3 py-2 border border-[#D4DFD6] rounded-xl text-xs font-semibold bg-white"
        >
          <option value="all">All Roles</option>
          <option value="student">Students</option>
          <option value="mess_admin">Mess Admins</option>
          <option value="super_admin">Super Admins</option>
        </select>
      </div>

      <div className="bg-white border border-[#E2EAE3] rounded-2xl overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs min-w-[640px]">
          <thead>
            <tr className="bg-[#F7F8F3] border-b border-[#E2EAE3] text-[#5F6F66] uppercase tracking-wider text-[10px]">
              <th className="py-3 px-4 font-bold">User</th>
              <th className="py-3 px-4 font-bold">Email</th>
              <th className="py-3 px-4 font-bold">Role</th>
              <th className="py-3 px-4 font-bold">Status</th>
              <th className="py-3 px-4 font-bold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0F4F0]">
            {filtered.map(u => (
              <tr key={u.id} className="hover:bg-[#F7F8F3]/60">
                <td className="py-3 px-4 font-bold text-[#123B2A]">{u.name}</td>
                <td className="py-3 px-4 text-[#5F6F66]">{u.email}</td>
                <td className="py-3 px-4">
                  <select
                    value={u.role}
                    onChange={e => changeRole(u.id, e.target.value)}
                    className="px-2.5 py-1 rounded-lg border border-[#D4DFD6] bg-white text-xs font-semibold text-[#123B2A]"
                  >
                    <option value="student">Student</option>
                    <option value="mess_admin">Mess Admin</option>
                    <option value="super_admin">Super Admin</option>
                  </select>
                </td>
                <td className="py-3 px-4">
                  {u.isActive ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#EAF3EC] text-[#16865A] font-semibold">
                      <UserCheck size={12} /> Active
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-red-50 text-red-700 font-semibold">
                      <UserX size={12} /> Disabled
                    </span>
                  )}
                </td>
                <td className="py-3 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => toggleStatus(u.id)}
                    className="text-xs font-bold text-[#16865A] hover:underline"
                  >
                    {u.isActive ? "Disable" : "Activate"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageTransition>
  );
}
