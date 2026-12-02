import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Utensils,
  CalendarDays,
  Star,
  Droplets,
  Apple,
  Scale,
  Sprout,
  ArrowRight,
  CheckCircle2,
  Shield,
  MessageSquareHeart,
  Sparkles,
  Megaphone,
  Clock
} from "lucide-react";
import { apiRequest } from "../../../../api/client";
import { useAuth } from "../../../../app/AuthContext";
import { MEAL_LABELS, MEAL_TIMINGS, MealType } from "../../../../constants/messMenu";
import { PageTransition, StaggerContainer, StaggerItem, HoverCard, NourishLoader } from "../../../../components/motion/MotionPrimitives";

interface DishItem {
  dishId: string;
  dishName: string;
  category: string;
  isVegetarian?: boolean;
  dietaryTags?: string[];
  averageRating?: number | null;
  ratingCount?: number;
}

interface MealItem {
  id: string;
  mealType: MealType;
  timing?: string;
  dishes: DishItem[];
}

interface PublicFeedbackSummary {
  totalSubmissions: number;
  liveSubmissions: number;
  demoSubmissions: number;
  hasDemoData: boolean;
  averageRating: number | null;
}

const nutritionInsights = [
  {
    icon: Scale,
    title: "Balanced Meals",
    text: "Pair grains and rotis with dal, vegetables, and curd for steady energy across classes."
  },
  {
    icon: Droplets,
    title: "Stay Hydrated",
    text: "Drink water regularly between meals and choose hydrating sides like buttermilk or raita."
  },
  {
    icon: Sprout,
    title: "Seasonal Food Awareness",
    text: "Fresh seasonal vegetables and fruits offer natural variety and better everyday freshness."
  },
  {
    icon: Apple,
    title: "Mindful Portions",
    text: "Take moderate servings first and go for seconds if needed—better for comfort and less plate waste."
  }
];

export function StudentHomePage() {
  const { user } = useAuth();
  const [meals, setMeals] = useState<MealItem[]>([]);
  const [summary, setSummary] = useState<PublicFeedbackSummary | null>(null);
  const [announcements, setAnnouncements] = useState<Array<{ id: string; title: string; content: string; priority: string }>>([]);
  const [loading, setLoading] = useState(true);
  const [sessionSubmissions, setSessionSubmissions] = useState<Array<{ dishName: string; rating: number; createdAt: string }>>([]);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("nourishnet-submitted-history");
      if (saved) setSessionSubmissions(JSON.parse(saved));
    } catch {
      // ignore
    }

    Promise.all([
      apiRequest<{ data: { meals: MealItem[] } }>("/public/menu/today").catch(() => ({ data: { meals: [] } })),
      apiRequest<{ data: PublicFeedbackSummary }>("/public/feedback/summary").catch(() => ({ data: null })),
      apiRequest<{ data: { announcements: any[] } }>("/announcements").catch(() => ({ data: { announcements: [] } }))
    ])
      .then(([mRes, sRes, aRes]) => {
        setMeals(mRes.data?.meals || []);
        if (sRes.data) setSummary(sRes.data);
        setAnnouncements(aRes.data?.announcements || []);
      })
      .finally(() => setLoading(false));
  }, []);

  const currentHour = new Date().getHours();
  const nextMealType: MealType =
    currentHour < 9 ? "breakfast" : currentHour < 14 ? "lunch" : currentHour < 18 ? "snacks" : "dinner";

  const studentPrefs = (() => {
    try {
      const raw = localStorage.getItem("nourishnet.student.prefs");
      return raw ? JSON.parse(raw) : { isVegetarian: true, lessOily: true, healthyPreference: true, preferredDishIds: [] };
    } catch {
      return { isVegetarian: true, lessOily: true, healthyPreference: true, preferredDishIds: [] };
    }
  })();

  const smartPicks = meals
    .flatMap(m => m.dishes.map(d => ({ ...d, mealType: m.mealType })))
    .filter(d => !studentPrefs.isVegetarian || d.isVegetarian !== false)
    .map(d => {
      let score = 70;
      const reasons: string[] = [];
      if (studentPrefs.preferredDishIds?.includes(d.dishId)) {
        score += 18;
        reasons.push("matches your favourite dish list");
      }
      if (d.averageRating && d.averageRating >= 4) {
        score += 10;
        reasons.push(`highly rated (${d.averageRating.toFixed(1)}/5)`);
      }
      if (studentPrefs.healthyPreference && d.dietaryTags?.some(t => t === "Healthy" || t === "High Protein" || t === "Low Oil")) {
        score += 8;
        reasons.push("fits your healthy meal preference");
      }
      if (reasons.length === 0) reasons.push("balanced dish in today's published menu");
      return { ...d, score: Math.min(99, score), reason: reasons.join(" & ") };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  const todayLabel = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  return (
    <PageTransition className="space-y-8">
      {/* Welcome Header */}
      <section className="rounded-3xl bg-gradient-to-br from-[#173D30] via-[#245B45] to-[#2D6E54] text-white p-7 sm:p-10 shadow-[0_20px_50px_rgba(23,61,48,0.14)]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1 rounded-full bg-white/15 text-[#D8EFE0]">
              <Shield size={13} /> {user ? `${user.name} · ${user.hostel || "Student Portal"}` : "Student Portal · JK Lakshmipat University"}
            </div>
            <h1 className="font-['Manrope'] font-extrabold text-3xl sm:text-4xl tracking-tight">
              {user ? `Welcome back, ${user.name.split(" ")[0]}` : "Welcome to Today’s Campus Mess"}
            </h1>
            <p className="text-sm sm:text-base text-[#D7ECE0]">
              {todayLabel} · Next up: <b className="text-white">{MEAL_LABELS[nextMealType]}</b> ({MEAL_TIMINGS[nextMealType]})
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/student/menu"
              className="inline-flex items-center gap-2 bg-white text-[#173D30] hover:bg-[#EAF2E9] font-semibold text-sm px-5 py-3 rounded-xl transition"
            >
              <Utensils size={16} /> View Today’s Menu
            </Link>
            <Link
              to="/student/feedback"
              className="inline-flex items-center gap-2 bg-[#173D30]/75 hover:bg-[#173D30] text-white border border-white/20 font-semibold text-sm px-5 py-3 rounded-xl transition"
            >
              <Star size={16} /> Rate Today’s Food
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Flow Strip: Anonymous Feedback Pulse + Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 bg-white border border-[#E2EAE3] rounded-2xl p-6 flex flex-col justify-between gap-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#245B45]">HOW IT WORKS FOR YOU</p>
              <h2 className="font-['Manrope'] font-bold text-xl text-[#173D30] mt-1">
                View Menu → Rate Food → Submit Feedback
              </h2>
              <p className="text-xs sm:text-sm text-[#5F6F66] mt-1">
                Every dish rating and comment helps the mess team improve taste, freshness, and portion planning.
              </p>
            </div>
            <span className="w-11 h-11 rounded-2xl bg-[#EAF2E9] text-[#245B45] grid place-items-center shrink-0">
              <MessageSquareHeart size={21} />
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Link
              to="/student/menu"
              className="rounded-xl bg-[#FAF9F5] hover:bg-[#EAF2E9] border border-[#E2EAE3] p-3.5 transition group"
            >
              <span className="text-[11px] font-bold text-[#245B45] block">01 · TODAY</span>
              <strong className="text-sm font-bold text-[#173D30] inline-flex items-center gap-1 mt-0.5">
                Today’s Menu <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
              </strong>
            </Link>
            <Link
              to="/student/weekly-menu"
              className="rounded-xl bg-[#FAF9F5] hover:bg-[#EAF2E9] border border-[#E2EAE3] p-3.5 transition group"
            >
              <span className="text-[11px] font-bold text-[#245B45] block">02 · SCHEDULE</span>
              <strong className="text-sm font-bold text-[#173D30] inline-flex items-center gap-1 mt-0.5">
                Weekly Menu <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
              </strong>
            </Link>
            <Link
              to="/student/feedback"
              className="rounded-xl bg-[#EAF2E9] hover:bg-[#dcecdf] border border-[#cde2d2] p-3.5 transition group"
            >
              <span className="text-[11px] font-bold text-[#245B45] block">03 · ANONYMOUS</span>
              <strong className="text-sm font-bold text-[#173D30] inline-flex items-center gap-1 mt-0.5">
                Rate Dishes <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
              </strong>
            </Link>
          </div>
        </section>

        {/* Feedback Submission Status Card */}
        <section className="lg:col-span-5 bg-white border border-[#E2EAE3] rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#245B45]">FEEDBACK STATUS</p>
            <h2 className="font-['Manrope'] font-bold text-xl text-[#173D30] mt-1">Your Anonymous Pulse</h2>
            <p className="text-xs text-[#5F6F66] mt-1">
              Ratings are stored without any student identity to guide menu quality.
            </p>
          </div>

          <div className="mt-4 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-[#EAF2E9]/75 border border-[#D4E6D8] p-3">
                <span className="text-[11px] text-[#496153] block">Submitted This Session</span>
                <strong className="text-lg font-extrabold text-[#173D30]">{sessionSubmissions.length}</strong>
              </div>
              <div className="rounded-xl bg-[#FAF9F5] border border-[#E2EAE3] p-3">
                <span className="text-[11px] text-[#5F6F66] block">Campus Ratings Stored</span>
                <strong className="text-lg font-extrabold text-[#173D30]">
                  {summary?.totalSubmissions ?? 0}
                  {summary?.averageRating ? ` (${summary.averageRating}/5)` : ""}
                </strong>
              </div>
            </div>

            {sessionSubmissions.length > 0 ? (
              <div className="text-xs text-[#245B45] bg-[#EAF2E9] rounded-xl p-3 flex items-center gap-2">
                <CheckCircle2 size={16} className="shrink-0" />
                <span>
                  Latest rated: <b>{sessionSubmissions[0].dishName}</b> ({sessionSubmissions[0].rating}/5 stars)
                </span>
              </div>
            ) : (
              <p className="text-xs text-[#5F6F66]">You have not submitted a rating in this browser session yet.</p>
            )}
          </div>
        </section>
      </div>

      {/* Today's Menu Preview */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#245B45]">TODAY’S SERVICE</p>
            <h2 className="font-['Manrope'] font-bold text-2xl text-[#173D30]">Today’s Mess Menu</h2>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/student/weekly-menu" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#245B45] hover:underline">
              <CalendarDays size={15} /> Weekly Schedule
            </Link>
            <Link to="/student/menu" className="inline-flex items-center gap-1.5 text-sm font-semibold bg-[#EAF2E9] text-[#173D30] px-3.5 py-2 rounded-xl hover:bg-[#dcecdf] transition">
              Full Dish Cards <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        {loading ? (
          <NourishLoader label="Loading today's published meals..." />
        ) : meals.length === 0 ? (
          <div className="bg-white border border-dashed border-[#CBD8CE] rounded-2xl p-8 text-center">
            <h3 className="font-bold text-base text-[#173D30]">No menu published for today yet</h3>
            <p className="text-sm text-[#5F6F66] mt-1">
              Check the Weekly Menu or check back once the mess administrator publishes today’s schedule.
            </p>
          </div>
        ) : (
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {meals.map(meal => (
              <StaggerItem key={meal.id}>
                <HoverCard className="h-full bg-white border border-[#E2EAE3] rounded-2xl p-5 flex flex-col justify-between shadow-2xs">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#EAF2E9] text-[#245B45]">
                        {MEAL_LABELS[meal.mealType] || meal.mealType}
                      </span>
                      <span className="text-[11px] text-[#5F6F66]">{meal.timing || "Scheduled"}</span>
                    </div>
                    <ul className="space-y-2">
                      {meal.dishes.map((d, i) => (
                        <li key={`${d.dishId}-${i}`} className="flex items-center justify-between text-sm border-b border-[#F2F5F2] last:border-0 pb-1.5 last:pb-0">
                          <span className="font-medium text-[#26352D]">{d.dishName}</span>
                          {d.averageRating ? (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#B45309]">
                              <Star size={12} fill="#F59E0B" color="#F59E0B" /> {d.averageRating}
                            </span>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    to="/student/feedback"
                    state={{ mealId: meal.id }}
                    className="mt-4 text-xs font-semibold text-[#245B45] hover:underline inline-flex items-center gap-1"
                  >
                    Rate this meal <ArrowRight size={13} />
                  </Link>
                </HoverCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}
      </section>

      {/* Smart Recommendations (AI Simulation — Demo Mode) & Announcements */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 bg-white border border-[#E2EAE3] rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#EAF3EC] text-[#16865A]">
                <Sparkles size={12} /> AI Simulation — Demo Mode
              </span>
              <h2 className="font-['Manrope'] font-bold text-xl text-[#123B2A] mt-1.5">Recommended For You Today</h2>
            </div>
            <Link to="/student/preferences" className="text-xs font-semibold text-[#16865A] hover:underline">
              Update Preferences →
            </Link>
          </div>

          {smartPicks.length === 0 ? (
            <p className="text-xs text-[#5F6F66]">Recommendations will appear once today’s menu is loaded.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {smartPicks.map(pick => (
                <div key={pick.dishId} className="rounded-xl bg-[#F7F8F3] border border-[#E2EAE3] p-3.5 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase text-[#16865A]">{MEAL_LABELS[pick.mealType]}</span>
                    <span className="text-[11px] font-extrabold text-[#123B2A] bg-[#B8E6C8]/50 px-2 py-0.5 rounded-full">
                      {pick.score}% match
                    </span>
                  </div>
                  <p className="font-bold text-sm text-[#123B2A]">{pick.dishName}</p>
                  <p className="text-[11px] text-[#5F6F66] leading-snug capitalize">{pick.reason}.</p>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="lg:col-span-5 bg-white border border-[#E2EAE3] rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-['Manrope'] font-bold text-lg text-[#123B2A] flex items-center gap-2">
              <Megaphone size={17} className="text-[#16865A]" /> Mess Announcements & Timings
            </h2>
          </div>
          {announcements.slice(0, 2).map(a => (
            <div key={a.id} className="rounded-xl bg-[#F7F8F3] border border-[#E2EAE3] p-3 space-y-1">
              <p className="text-xs font-bold text-[#123B2A]">{a.title}</p>
              <p className="text-[11px] text-[#5F6F66]">{a.content}</p>
            </div>
          ))}
          <div className="grid grid-cols-2 gap-2 pt-1 text-[11px] text-[#4D5D54]">
            {(["breakfast", "lunch", "snacks", "dinner"] as MealType[]).map(m => (
              <div key={m} className="flex items-center gap-1.5 bg-white border border-[#E2EAE3] rounded-lg px-2.5 py-1.5">
                <Clock size={11} className="text-[#16865A] shrink-0" />
                <span className="truncate">
                  <b>{MEAL_LABELS[m]}:</b> {MEAL_TIMINGS[m]}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Food & Nutrition Insights */}
      <section className="space-y-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#245B45]">GENERAL WELLNESS TIPS</p>
          <h2 className="font-['Manrope'] font-bold text-2xl text-[#173D30]">Food & Nutrition Insights</h2>
          <p className="text-xs text-[#5F6F66]">General everyday dining habits (informational only, not medical advice).</p>
        </div>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {nutritionInsights.map(item => (
            <StaggerItem key={item.title}>
              <HoverCard className="h-full bg-white border border-[#E2EAE3] rounded-2xl p-5 space-y-2.5">
                <span className="w-9 h-9 rounded-xl bg-[#EAF2E9] text-[#245B45] grid place-items-center">
                  <item.icon size={18} />
                </span>
                <h3 className="font-bold text-sm text-[#173D30]">{item.title}</h3>
                <p className="text-xs text-[#5F6F66] leading-relaxed">{item.text}</p>
              </HoverCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>
    </PageTransition>
  );
}
