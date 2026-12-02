import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Star, Clock, Utensils, Leaf, Sparkles } from "lucide-react";
import { apiRequest } from "../../../../api/client";
import { DishImage } from "../../../../components/shared/DishImage";
import { PageTransition, HoverCard, NourishLoader } from "../../../../components/motion/MotionPrimitives";
import { COMMON_DAILY_ITEMS, MEAL_LABELS, MealType } from "../../../../constants/messMenu";

interface Dish {
  dishId: string;
  dishName: string;
  category?: string;
  description?: string;
  imageUrl?: string;
  dietaryTags?: string[];
  isVegetarian?: boolean;
  calories?: number;
  averageRating?: number | null;
  ratingCount?: number;
}

interface Meal {
  id: string;
  serviceDate?: string;
  mealType: MealType;
  timing?: string;
  dishes: Dish[];
}

export function MenuexplorerPage() {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [commonItems, setCommonItems] = useState<Record<string, string[]>>(COMMON_DAILY_ITEMS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeMealFilter, setActiveMealFilter] = useState<string>("all");
  const [vegOnly, setVegOnly] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem("nourishnet.student.prefs");
      return saved ? Boolean(JSON.parse(saved).isVegetarian) : false;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    apiRequest<{ data: { meals: Meal[]; commonDailyItems?: Record<string, string[]> } }>("/public/menu/today")
      .then(menuRes => {
        setMeals(menuRes.data?.meals || []);
        if (menuRes.data?.commonDailyItems) {
          setCommonItems(menuRes.data.commonDailyItems);
        }
      })
      .catch(() => setError("Today’s menu is temporarily unavailable. Please try again shortly."))
      .finally(() => setLoading(false));
  }, []);

  const visibleMeals = activeMealFilter === "all" ? meals : meals.filter(m => m.mealType === activeMealFilter);

  return (
    <PageTransition className="space-y-7">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#16865A]">STUDENT PORTAL · DAILY MENU</p>
          <h1 className="font-['Manrope'] font-extrabold text-3xl text-[#123B2A] mt-1">Today’s Mess Menu</h1>
          <p className="text-sm text-[#5F6F66] mt-1">
            Published meals for {new Date().toLocaleDateString("en-IN", { weekday: "long", month: "short", day: "numeric", year: "numeric" })}.
          </p>
        </div>

        <Link
          to="/student/feedback"
          className="inline-flex items-center gap-2 bg-[#123B2A] hover:bg-[#16865A] text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition self-start sm:self-auto"
        >
          <Star size={16} /> Rate & Give Feedback
        </Link>
      </div>

      {/* Meal Category & Dietary Filter Bar */}
      <div className="bg-white border border-[#E2EAE3] rounded-2xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#5F6F66] mr-1">Meal:</span>
          {(["all", "breakfast", "lunch", "snacks", "dinner"] as const).map(tab => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveMealFilter(tab)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${
                activeMealFilter === tab
                  ? "bg-[#123B2A] text-white shadow-xs"
                  : "bg-[#F7F8F3] text-[#4D5D54] border border-[#E2EAE3] hover:bg-[#EAF2E9]"
              }`}
            >
              {tab === "all" ? "All Meals" : MEAL_LABELS[tab]}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setVegOnly(v => !v)}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border transition ${
            vegOnly
              ? "bg-[#EAF3EC] border-[#16865A] text-[#123B2A]"
              : "bg-white border-[#E2EAE3] text-[#5F6F66] hover:bg-[#F7F8F3]"
          }`}
        >
          <Leaf size={13} className={vegOnly ? "text-[#16865A]" : "text-[#7A8A80]"} />
          {vegOnly ? "Veg-Only Filter: ON" : "Hide Non-Veg Dishes"}
        </button>
      </div>

      {loading ? (
        <NourishLoader label="Fetching today's dishes..." />
      ) : error ? (
        <div className="bg-white border border-red-200 rounded-2xl p-8 text-center text-sm text-red-700">{error}</div>
      ) : visibleMeals.length === 0 ? (
        <div className="bg-white border border-dashed border-[#CBD8CE] rounded-2xl p-10 text-center">
          <Utensils size={28} className="mx-auto text-[#7B8E82] mb-2" />
          <h3 className="font-bold text-base text-[#123B2A]">No menu published for this selection</h3>
          <p className="text-sm text-[#5F6F66] mt-1">
            When the mess administrator publishes meals for today, they will appear here automatically.
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {visibleMeals.map(meal => {
            const filteredDishes = vegOnly
              ? meal.dishes.filter(d => d.isVegetarian !== false)
              : meal.dishes;
            const dailyExtras = commonItems[meal.mealType] || [];

            return (
              <section key={meal.id} className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2EAE3] pb-2.5">
                  <div className="flex items-center gap-3">
                    <h2 className="font-['Manrope'] font-extrabold text-xl text-[#123B2A]">
                      {MEAL_LABELS[meal.mealType] || meal.mealType}
                    </h2>
                    {meal.timing && (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#5F6F66] bg-white border border-[#E2EAE3] px-2.5 py-1 rounded-full">
                        <Clock size={12} /> {meal.timing}
                      </span>
                    )}
                  </div>
                  <Link
                    to="/student/feedback"
                    state={{ mealId: meal.id }}
                    className="text-xs font-semibold text-[#16865A] hover:underline"
                  >
                    Rate overall {MEAL_LABELS[meal.mealType]} →
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {filteredDishes.map((dish, idx) => {
                    const isVeg = dish.isVegetarian !== false;
                    return (
                      <HoverCard
                        key={`${dish.dishId}-${idx}`}
                        className="bg-white border border-[#E2EAE3] rounded-2xl overflow-hidden flex flex-col justify-between shadow-2xs hover:shadow-[0_14px_34px_rgba(18,59,42,0.08)] transition-shadow"
                      >
                        <div>
                          <div className="relative overflow-hidden">
                            <DishImage
                              src={dish.imageUrl}
                              alt={dish.dishName}
                              className="w-full h-36 object-cover transition-transform duration-500 hover:scale-105"
                            />
                            <span
                              className={`absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold shadow-xs ${
                                isVeg ? "bg-white/95 text-[#16865A]" : "bg-red-600 text-white"
                              }`}
                            >
                              <span className={`w-1.5 h-1.5 rounded-full ${isVeg ? "bg-[#16865A]" : "bg-white"}`} />
                              {isVeg ? "VEG" : "NON-VEG"}
                            </span>
                          </div>
                          <div className="p-4 space-y-2">
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="font-bold text-base text-[#123B2A] leading-snug">{dish.dishName}</h3>
                              {dish.category && (
                                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#EAF2E9] text-[#16865A] shrink-0">
                                  {dish.category}
                                </span>
                              )}
                            </div>
                            {dish.description && (
                              <p className="text-xs text-[#5F6F66] line-clamp-2">{dish.description}</p>
                            )}
                            <div className="flex flex-wrap gap-1 pt-0.5">
                              {dish.calories && (
                                <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-[#F7F8F3] text-[#4D5D54] border border-[#E2EAE3]">
                                  {dish.calories} kcal
                                </span>
                              )}
                              {dish.dietaryTags?.slice(0, 2).map(tag => (
                                <span
                                  key={tag}
                                  className={`text-[11px] font-medium px-2 py-0.5 rounded-md border ${
                                    tag === "Non-Vegetarian"
                                      ? "bg-red-50 text-red-700 border-red-200"
                                      : "bg-[#F7F8F3] text-[#4D5D54] border-[#E2EAE3]"
                                  }`}
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="px-4 py-3 border-t border-[#F0F4F0] bg-[#FCFCFA] flex items-center justify-between gap-2">
                          {dish.averageRating !== null && dish.averageRating !== undefined ? (
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#123B2A]">
                              <Star size={13} className="fill-[#D6B36A] text-[#D6B36A]" />
                              {dish.averageRating.toFixed(1)}
                              <span className="font-normal text-[#7B857D]">({dish.ratingCount})</span>
                            </span>
                          ) : (
                            <span className="text-xs text-[#7B857D]">No ratings yet</span>
                          )}

                          <Link
                            to="/student/feedback"
                            state={{ mealId: meal.id, dishName: dish.dishName }}
                            className="text-xs font-semibold text-[#16865A] hover:text-[#123B2A] hover:underline"
                          >
                            Rate dish →
                          </Link>
                        </div>
                      </HoverCard>
                    );
                  })}
                </div>

                {/* Common Daily Items */}
                {dailyExtras.length > 0 && (
                  <div className="bg-white border border-[#E2EAE3] rounded-2xl p-4 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#123B2A] mr-2">
                      <Sparkles size={13} className="text-[#D6B36A]" />
                      Common Daily {MEAL_LABELS[meal.mealType]} Items:
                    </span>
                    {dailyExtras.map(item => (
                      <span
                        key={item}
                        className="text-xs font-medium px-2.5 py-1 rounded-full bg-[#F7F8F3] border border-[#E2EAE3] text-[#4D5D54]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}
    </PageTransition>
  );
}
