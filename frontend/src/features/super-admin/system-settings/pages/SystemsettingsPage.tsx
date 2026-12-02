import { useEffect, useState } from "react";
import { Save, Check } from "lucide-react";
import { apiRequest } from "../../../../api/client";
import { useToast } from "../../../../app/ToastContext";
import { PageTransition } from "../../../../components/motion/MotionPrimitives";

export function SystemsettingsPage() {
  const { showToast } = useToast();
  const [settings, setSettings] = useState<any>({
    institution: "JK Lakshmipat University",
    defaultCity: "Jaipur, Rajasthan",
    activeMenuRange: "30 Nov 2026 – 06 Dec 2026",
    aiMode: "Simulated Local Rule-Based Engine (Demo Mode)"
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    apiRequest<{ data: any }>("/super/settings")
      .then(res => {
        if (res.data) setSettings((prev: any) => ({ ...prev, ...res.data }));
      })
      .catch(() => {});
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiRequest("/super/settings", {
        method: "PUT",
        body: JSON.stringify({
          institution: settings.institution,
          defaultCity: settings.defaultCity
        })
      });
      setSaved(true);
      showToast("System configuration saved.", "success");
      setTimeout(() => setSaved(false), 3000);
    } catch {
      showToast("Failed to save system settings", "error");
    }
  };

  return (
    <PageTransition className="max-w-3xl space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-[#16865A]">PLATFORM CONFIGURATION</p>
        <h1 className="font-['Manrope'] font-extrabold text-2xl sm:text-3xl text-[#123B2A] mt-1">System Settings</h1>
        <p className="text-sm text-[#5F6F66] mt-1">Configure institution defaults and demo simulation parameters.</p>
      </div>

      {saved && (
        <div className="bg-[#EAF3EC] border border-[#16865A] text-[#123B2A] px-4 py-3 rounded-xl text-xs font-bold flex items-center gap-2">
          <Check size={15} className="text-[#16865A]" /> System settings updated!
        </div>
      )}

      <form onSubmit={handleSave} className="bg-white border border-[#E2EAE3] rounded-2xl p-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block space-y-1">
            <span className="text-xs font-bold text-[#26352D]">Institution Name</span>
            <input
              type="text"
              value={settings.institution}
              onChange={e => setSettings({ ...settings, institution: e.target.value })}
              className="w-full px-3.5 py-2 border border-[#D4DFD6] rounded-xl text-sm"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-xs font-bold text-[#26352D]">Default City (Weather)</span>
            <input
              type="text"
              value={settings.defaultCity}
              onChange={e => setSettings({ ...settings, defaultCity: e.target.value })}
              className="w-full px-3.5 py-2 border border-[#D4DFD6] rounded-xl text-sm"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#F0F4F0]">
          <div className="p-3.5 rounded-xl bg-[#F7F8F3] border border-[#E2EAE3]">
            <p className="text-[11px] font-bold uppercase text-[#5F6F66]">Active Weekly Menu</p>
            <p className="text-sm font-bold text-[#123B2A] mt-0.5">{settings.activeMenuRange}</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#F7F8F3] border border-[#E2EAE3]">
            <p className="text-[11px] font-bold uppercase text-[#5F6F66]">AI Engine Mode</p>
            <p className="text-sm font-bold text-[#16865A] mt-0.5">{settings.aiMode}</p>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-[#123B2A] hover:bg-[#16865A] text-white text-xs font-semibold px-5 py-2.5 rounded-xl transition"
          >
            <Save size={15} /> Save Configuration
          </button>
        </div>
      </form>
    </PageTransition>
  );
}
