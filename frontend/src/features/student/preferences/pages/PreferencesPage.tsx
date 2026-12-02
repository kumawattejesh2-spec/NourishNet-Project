import { useState, useEffect } from "react";
import { Heart, Check, Save, Sparkles, Leaf, Flame, Droplets, Salad } from "lucide-react";
import { apiRequest } from "../../../../api/client";
import { useAuth } from "../../../../app/AuthContext";
import { PageTransition } from "../../../../components/motion/MotionPrimitives";

interface DishOption {
  id: string;
  name: string;
  isVegetarian: boolean;
  category: string;
}

interface PrefState {
  isVegetarian: boolean;
  isVegan: boolean;
  isJain: boolean;
  lessSpicy: boolean;
  lessOily: boolean;
  healthyPreference: boolean;
  preferredDishIds: string[];
  favoriteIngredients: string[];
}

const STORAGE_KEY = "nourishnet.student.prefs";

const DEFAULT_PREFS: PrefState = {
  isVegetarian: true,
  isVegan: false,
  isJain: false,
  lessSpicy: false,
  lessOily: true,
  healthyPreference: true,
  preferredDishIds: ["dish-poha", "dish-paneer-toofani", "dish-idli"],
  favoriteIngredients: ["Paneer", "Basmati Rice", "Curd"]
};

export function PreferencesPage() {
  const { user } = useAuth();
  const [prefs, setPrefs] = useState<PrefState>(() => {
    try {
      const cached = localStorage.getItem(STORAGE_KEY);
      return cached ? { ...DEFAULT_PREFS, ...JSON.parse(cached) } : DEFAULT_PREFS;
    } catch {
      return DEFAULT_PREFS;
    }
  });
  const [dishes, setDishes] = useState<DishOption[]>([]);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    apiRequest<{ data: { dishes: DishOption[] } }>("/public/dishes")
      .then(r => setDishes(r.data?.dishes || []))
      .catch(() => {});

    if (user) {
      apiRequest<{ success: boolean; data: { preferences: any } }>("/student/preferences")
        .then(res => {
          if (res.data?.preferences) {
            const merged = { ...DEFAULT_PREFS, ...res.data.preferences };
            setPrefs(merged);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
          }
        })
        .catch(() => {});
    }
  }, [user]);

  const handleSave = async () => {
    setSaving(true);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    try {
      if (user) {
        await apiRequest("/student/preferences", {
          method: "PUT",
          body: JSON.stringify(prefs)
        });
      }
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch {
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } finally {
      setSaving(false);
    }
  };

  const toggleDish = (id: string) => {
    setPrefs(p => ({
      ...p,
      preferredDishIds: p.preferredDishIds.includes(id)
        ? p.preferredDishIds.filter(x => x !== id)
        : [...p.preferredDishIds, id]
    }));
  };

  return (
    <PageTransition className="max-w-4xl space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-[#16865A]">DINING PROFILE · DEMO PREFERENCES</p>
        <h1 className="font-['Manrope'] font-extrabold text-3xl text-[#123B2A] mt-1">Food Preferences</h1>
        <p className="text-sm text-[#5F6F66] mt-1">
          Personalize your dietary profile. Your choices filter menus and power NourishNet’s simulated smart recommendations.
        </p>
      </div>

      {saved && (
        <div className="bg-[#EAF3EC] border border-[#16865A] text-[#123B2A] px-4 py-3 rounded-xl text-sm font-semibold flex items-center gap-2">
          <Check size={17} className="text-[#16865A]" />
          Food preferences saved! Your personalized recommendations are updated.
        </div>
      )}

      {/* Diet Type */}
      <section className="bg-white border border-[#E2EAE3] rounded-2xl p-6 space-y-4">
        <h2 className="font-['Manrope'] font-bold text-lg text-[#123B2A]">Dietary Preference</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setPrefs(p => ({ ...p, isVegetarian: true }))}
            className={`p-4 rounded-xl border text-left transition flex items-center gap-3 ${
              prefs.isVegetarian
                ? "bg-[#EAF3EC] border-[#16865A] text-[#123B2A]"
                : "bg-[#F7F8F3] border-[#E2EAE3] text-[#4D5D54]"
            }`}
          >
            <Leaf size={18} className="text-[#16865A]" />
            <div>
              <span className="block text-sm font-bold">Vegetarian</span>
              <span className="block text-xs text-[#5F6F66]">Exclude Egg Curry & Chicken from recommendations</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setPrefs(p => ({ ...p, isVegetarian: false }))}
            className={`p-4 rounded-xl border text-left transition flex items-center gap-3 ${
              !prefs.isVegetarian
                ? "bg-[#EAF3EC] border-[#16865A] text-[#123B2A]"
                : "bg-[#F7F8F3] border-[#E2EAE3] text-[#4D5D54]"
            }`}
          >
            <Sparkles size={18} className="text-[#D6B36A]" />
            <div>
              <span className="block text-sm font-bold">Non-Vegetarian (All Dishes)</span>
              <span className="block text-xs text-[#5F6F66]">Include both Veg and Non-Veg specials</span>
            </div>
          </button>
        </div>

        <h3 className="font-bold text-sm text-[#123B2A] pt-2">Preparation & Wellness Preferences</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <label className="flex items-center gap-3 p-3.5 rounded-xl border border-[#E2EAE3] bg-[#F7F8F3] cursor-pointer">
            <input
              type="checkbox"
              checked={prefs.lessSpicy}
              onChange={e => setPrefs(p => ({ ...p, lessSpicy: e.target.checked }))}
              className="accent-[#16865A] w-4 h-4"
            />
            <span className="flex items-center gap-1.5 text-sm font-semibold text-[#123B2A]">
              <Flame size={15} className="text-amber-600" /> Less Spicy
            </span>
          </label>

          <label className="flex items-center gap-3 p-3.5 rounded-xl border border-[#E2EAE3] bg-[#F7F8F3] cursor-pointer">
            <input
              type="checkbox"
              checked={prefs.lessOily}
              onChange={e => setPrefs(p => ({ ...p, lessOily: e.target.checked }))}
              className="accent-[#16865A] w-4 h-4"
            />
            <span className="flex items-center gap-1.5 text-sm font-semibold text-[#123B2A]">
              <Droplets size={15} className="text-sky-600" /> Less Oily
            </span>
          </label>

          <label className="flex items-center gap-3 p-3.5 rounded-xl border border-[#E2EAE3] bg-[#F7F8F3] cursor-pointer">
            <input
              type="checkbox"
              checked={prefs.healthyPreference}
              onChange={e => setPrefs(p => ({ ...p, healthyPreference: e.target.checked }))}
              className="accent-[#16865A] w-4 h-4"
            />
            <span className="flex items-center gap-1.5 text-sm font-semibold text-[#123B2A]">
              <Salad size={15} className="text-[#16865A]" /> Healthy Meal Focus
            </span>
          </label>
        </div>
      </section>

      {/* Favourite Dishes */}
      <section className="bg-white border border-[#E2EAE3] rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-['Manrope'] font-bold text-lg text-[#123B2A] flex items-center gap-2">
              <Heart size={18} className="text-[#16865A]" /> Favourite Dishes
            </h2>
            <p className="text-xs text-[#5F6F66] mt-0.5">Select dishes from this week’s menu that you enjoy most.</p>
          </div>
          <span className="text-xs font-bold text-[#16865A] bg-[#EAF3EC] px-2.5 py-1 rounded-full">
            {prefs.preferredDishIds.length} selected
          </span>
        </div>

        <div className="flex flex-wrap gap-2 max-h-64 overflow-y-auto pr-1">
          {dishes
            .filter(d => !prefs.isVegetarian || d.isVegetarian)
            .map(d => {
              const active = prefs.preferredDishIds.includes(d.id);
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => toggleDish(d.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
                    active
                      ? "bg-[#123B2A] text-white border-[#123B2A]"
                      : "bg-[#F7F8F3] text-[#4D5D54] border-[#E2EAE3] hover:bg-[#EAF2E9]"
                  }`}
                >
                  {active ? "♥ " : "+ "}
                  {d.name}
                </button>
              );
            })}
        </div>
      </section>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-2 bg-[#123B2A] hover:bg-[#16865A] text-white font-semibold text-sm px-6 py-3 rounded-xl transition disabled:opacity-60"
        >
          <Save size={16} />
          {saving ? "Saving..." : "Save Preferences"}
        </button>
      </div>
    </PageTransition>
  );
}
