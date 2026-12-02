import { useState, useEffect } from "react";
import { Plus, Building2, MapPin, Clock } from "lucide-react";
import { apiRequest } from "../../../../api/client";
import { useToast } from "../../../../app/ToastContext";
import { PageTransition } from "../../../../components/motion/MotionPrimitives";

export function MessmanagementPage() {
  const { showToast } = useToast();
  const [messes, setMesses] = useState<any[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name: "", campus: "Mahapura Campus", city: "Jaipur, Rajasthan" });

  useEffect(() => {
    loadMesses();
  }, []);

  const loadMesses = async () => {
    try {
      const res = await apiRequest<{ success: boolean; data: { messes: any[] } }>("/super/messes");
      if (res.data?.messes) setMesses(res.data.messes);
    } catch (e: any) {
      showToast(e?.message || "Failed to load messes", "error");
    }
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiRequest("/super/messes", {
        method: "POST",
        body: JSON.stringify(form)
      });
      showToast(`${form.name} registered.`, "success");
      setShowAdd(false);
      setForm({ name: "", campus: "Mahapura Campus", city: "Jaipur, Rajasthan" });
      loadMesses();
    } catch {
      showToast("Failed to add mess", "error");
    }
  };

  return (
    <PageTransition className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#16865A]">CAMPUS FACILITIES</p>
          <h1 className="font-['Manrope'] font-extrabold text-2xl sm:text-3xl text-[#123B2A] mt-1">Mess Facility Directory</h1>
          <p className="text-sm text-[#5F6F66] mt-1">Oversee participating university dining halls and campus allocations.</p>
        </div>

        <button
          type="button"
          onClick={() => setShowAdd(!showAdd)}
          className="inline-flex items-center gap-2 bg-[#123B2A] hover:bg-[#16865A] text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition"
        >
          <Plus size={15} /> {showAdd ? "Close Form" : "Register New Mess"}
        </button>
      </div>

      {showAdd && (
        <form onSubmit={handleAdd} className="bg-white border border-[#E2EAE3] rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
          <label className="block space-y-1">
            <span className="text-xs font-semibold">Mess Facility Name</span>
            <input
              type="text"
              required
              placeholder="e.g. East Campus Dining Hall"
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              className="w-full px-3 py-2 border border-[#D4DFD6] rounded-xl text-xs"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-xs font-semibold">Campus</span>
            <input
              type="text"
              required
              value={form.campus}
              onChange={e => setForm({ ...form, campus: e.target.value })}
              className="w-full px-3 py-2 border border-[#D4DFD6] rounded-xl text-xs"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-xs font-semibold">City</span>
            <input
              type="text"
              required
              value={form.city}
              onChange={e => setForm({ ...form, city: e.target.value })}
              className="w-full px-3 py-2 border border-[#D4DFD6] rounded-xl text-xs"
            />
          </label>
          <button type="submit" className="bg-[#123B2A] hover:bg-[#16865A] text-white text-xs font-semibold px-4 py-2.5 rounded-xl">
            Save Facility
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {messes.map(m => (
          <div key={m.id} className="bg-white border border-[#E2EAE3] rounded-2xl p-5 space-y-3">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#EAF3EC] text-[#16865A] grid place-items-center">
                  <Building2 size={18} />
                </div>
                <div>
                  <h2 className="font-['Manrope'] font-bold text-lg text-[#123B2A]">{m.name}</h2>
                  <p className="text-xs text-[#5F6F66] flex items-center gap-1">
                    <MapPin size={12} /> {m.institution} · {m.campus}
                  </p>
                </div>
              </div>
              <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#EAF3EC] text-[#16865A]">Active</span>
            </div>

            {m.mealTimings && (
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#F0F4F0] text-xs text-[#4D5D54]">
                <span className="flex items-center gap-1"><Clock size={11} className="text-[#16865A]" /> Breakfast: {m.mealTimings.breakfast}</span>
                <span className="flex items-center gap-1"><Clock size={11} className="text-[#16865A]" /> Lunch: {m.mealTimings.lunch}</span>
                <span className="flex items-center gap-1"><Clock size={11} className="text-[#16865A]" /> High Tea: {m.mealTimings.snacks}</span>
                <span className="flex items-center gap-1"><Clock size={11} className="text-[#16865A]" /> Dinner: {m.mealTimings.dinner}</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </PageTransition>
  );
}
