import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Utensils,
  MessageSquareHeart,
  Star,
  ThumbsUp,
  ThumbsDown,
  Trash2,
  CloudSun,
  ClipboardCheck,
  Sparkles,
  ArrowRight,
  Boxes,
  TrendingDown,
  AlertTriangle,
  CalendarDays,
  RefreshCw,
  CheckCircle2,
  Package,
  Activity,
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { PageHeader } from "../../../../components/shared/PageHeader";
import { StatCard } from "../../../../components/shared/StatCard";
import { apiRequest } from "../../../../api/client";
import {
  PageTransition,
  NourishLoader,
} from "../../../../components/motion/MotionPrimitives";

const panel =
  "bg-white border border-[#E6ECE7] rounded-2xl shadow-[0_2px_12px_rgba(23,61,48,0.035)]";

const linkStyle =
  "inline-flex items-center gap-1.5 text-xs font-bold text-[#245B45] hover:text-[#173D30] transition-colors";

export function AdminOverviewPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const loadDashboard = useCallback(() => {
    setLoading(true);
    setError(false);

    apiRequest<{ data: any }>("/admin/analytics")
      .then((res) => {
        setData(res.data);
        setLastUpdated(new Date());
      })
      .catch(() => {
        setError(true);
        setData(null);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const ov = data?.overview;

  const wastePercentage = Number(ov?.estimatedWastePct ?? 0);

  return (
    <PageTransition className="space-y-7 pb-8">

      {/* PAGE HEADER */}

      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
        <PageHeader
          eyebrow="MESS OPERATIONS · JKLU JAIPUR"
          title="Mess Operations Dashboard"
          description="Monitor dining performance, student satisfaction, food wastage and inventory."
          action={
            <Link
              to="/admin/recommendations"
              className="inline-flex items-center gap-2 bg-[#245B45] hover:bg-[#173D30] text-white text-xs font-bold px-4 py-3 rounded-xl transition-all shadow-sm"
            >
              <Sparkles size={15} />
              Review AI Insights
              <ArrowRight size={14} />
            </Link>
          }
        />

        <div className="flex items-center gap-3 self-start xl:self-center">
          <div className="flex items-center gap-2 text-xs text-[#718078]">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            {lastUpdated
              ? `Updated ${lastUpdated.toLocaleTimeString("en-IN", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}`
              : "Waiting for data"}
          </div>

          <button
            onClick={loadDashboard}
            disabled={loading}
            className="flex items-center gap-2 border border-[#DCE6DE] bg-white hover:bg-[#F5F8F5] px-3 py-2.5 rounded-xl text-xs font-semibold text-[#245B45] transition"
          >
            <RefreshCw
              size={14}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>
      </div>

      {/* LOADING */}

      {loading ? (
        <NourishLoader label="Loading mess operations analytics..." />
      ) : error ? (
        <div className={`${panel} p-10 text-center`}>
          <AlertTriangle
            size={35}
            className="mx-auto text-amber-500 mb-3"
          />
          <h3 className="text-lg font-bold text-[#173D30]">
            Unable to load dashboard
          </h3>
          <p className="text-sm text-[#718078] mt-2">
            The analytics service could not be reached. Please try again.
          </p>
          <button
            onClick={loadDashboard}
            className="mt-5 bg-[#245B45] text-white px-5 py-2.5 rounded-xl text-sm font-semibold"
          >
            Try Again
          </button>
        </div>
      ) : (
        <>
          {/* KPI SECTION */}

          <section>
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-[11px] font-bold tracking-[0.15em] text-[#829087] uppercase">
                  Performance Overview
                </p>
                <h2 className="text-lg font-bold text-[#173D30] mt-1">
                  Key Operations Metrics
                </h2>
              </div>

              <span className="text-xs text-[#829087]">
                Demo Dataset · {ov?.totalDemoStudents ?? 0} Demo Students
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              <StatCard
                label="Total Feedback Received"
                value={ov?.totalFeedback ?? 0}
                note={`${ov?.liveFeedbackCount ?? 0} live · ${ov?.demoFeedbackCount ?? 0} demo`}
                icon={MessageSquareHeart}
              />

              <StatCard
                label="Average Food Rating"
                value={
                  ov?.averageSatisfaction !== null &&
                  ov?.averageSatisfaction !== undefined
                    ? `${ov.averageSatisfaction} / 5`
                    : "No ratings"
                }
                note={
                  ov?.totalFeedback
                    ? `${ov.positivePercentage ?? 0}% positive ratings`
                    : "Waiting for student ratings"
                }
                icon={Star}
              />

              <StatCard
                label="Estimated Food Waste"
                value={`${ov?.totalWastedKg ?? 0} kg`}
                note={`${ov?.estimatedWastePct ?? 0}% of ${ov?.totalPreparedKg ?? 0} kg prepared`}
                icon={Trash2}
              />

              <StatCard
                label="Pending Menu Decisions"
                value={ov?.pendingMenuDecisions ?? 0}
                note={`${ov?.activeLowStockItems ?? 0} low-stock alerts`}
                icon={ClipboardCheck}
              />
            </div>
          </section>

          {/* INSIGHTS SECTION */}

          <section className="grid grid-cols-1 md:grid-cols-3 gap-4">

            <div className={`${panel} p-5`}>
              <div className="flex items-center justify-between mb-5">
                <span className="text-[11px] font-bold tracking-wider text-[#245B45]">
                  MOST LIKED DISH
                </span>
                <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-700">
                  <ThumbsUp size={18} />
                </div>
              </div>

              {ov?.mostLikedDish ? (
                <>
                  <h3 className="text-xl font-bold text-[#173D30]">
                    {ov.mostLikedDish.dishName}
                  </h3>
                  <p className="text-xs text-[#718078] mt-2">
                    Rated{" "}
                    <b>{ov.mostLikedDish.averageRating}/5</b> across{" "}
                    {ov.mostLikedDish.count} submissions
                  </p>
                </>
              ) : (
                <p className="text-sm text-[#829087]">
                  No dish-level ratings available yet.
                </p>
              )}
            </div>

            <div className={`${panel} p-5`}>
              <div className="flex items-center justify-between mb-5">
                <span className="text-[11px] font-bold tracking-wider text-amber-700">
                  NEEDS ATTENTION
                </span>
                <div className="p-2.5 rounded-xl bg-amber-50 text-amber-700">
                  <ThumbsDown size={18} />
                </div>
              </div>

              {ov?.mostDislikedDish ? (
                <>
                  <h3 className="text-xl font-bold text-[#173D30]">
                    {ov.mostDislikedDish.dishName}
                  </h3>
                  <p className="text-xs text-[#718078] mt-2">
                    Rated{" "}
                    <b>{ov.mostDislikedDish.averageRating}/5</b> ·{" "}
                    {ov.mostDislikedDish.negativeCount} low ratings
                  </p>
                </>
              ) : (
                <p className="text-sm text-[#829087]">
                  No dish-level concerns detected yet.
                </p>
              )}
            </div>

            <div className="bg-[#EAF3EC] border border-[#D4E6D8] rounded-2xl p-5">
              <div className="flex items-center justify-between mb-5">
                <span className="text-[11px] font-bold tracking-wider text-[#245B45]">
                  JAIPUR WEATHER
                </span>
                <div className="p-2.5 rounded-xl bg-white/70 text-[#245B45]">
                  <CloudSun size={18} />
                </div>
              </div>

              {data?.weatherSummary?.available &&
              data.weatherSummary.current ? (
                <>
                  <h3 className="text-xl font-bold text-[#173D30]">
                    {Math.round(
                      data.weatherSummary.current.temperatureC
                    )}
                    °C · {data.weatherSummary.current.condition}
                  </h3>

                  <p className="text-xs text-[#496153] mt-2">
                    {data.weatherSummary.headline}
                  </p>

                  <Link
                    to="/admin/weather"
                    className={`${linkStyle} mt-4`}
                  >
                    Weather Intelligence <ArrowRight size={13} />
                  </Link>
                </>
              ) : (
                <p className="text-sm text-[#496153]">
                  Weather information is temporarily unavailable.
                </p>
              )}
            </div>
          </section>

          {/* ANALYTICS + MENU */}

          <section className="grid grid-cols-1 xl:grid-cols-12 gap-5">

            {/* WASTE CHART */}

            <div className={`${panel} xl:col-span-7 p-6`}>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div>
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-emerald-50 text-[#245B45]">
                      <TrendingDown size={18} />
                    </div>
                    <h3 className="font-bold text-[#173D30]">
                      Food Waste Analytics
                    </h3>
                  </div>

                  <p className="text-xs text-[#829087] mt-2">
                    Daily discarded food quantity in kilograms
                  </p>
                </div>

                <Link to="/admin/wastage" className={linkStyle}>
                  View Reports <ArrowRight size={13} />
                </Link>
              </div>

              {data?.wasteTrends?.length ? (
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={data.wasteTrends}
                      margin={{
                        top: 10,
                        right: 5,
                        left: -20,
                        bottom: 0,
                      }}
                    >
                      <CartesianGrid
                        strokeDasharray="4 4"
                        vertical={false}
                        stroke="#EDF1ED"
                      />

                      <XAxis
                        dataKey="day"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 11, fill: "#829087" }}
                        dy={10}
                      />

                      <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 11, fill: "#829087" }}
                      />

                      <Tooltip
                        cursor={{ fill: "#F3F7F3" }}
                        contentStyle={{
                          borderRadius: 12,
                          border: "1px solid #E6ECE7",
                          fontSize: 12,
                        }}
                      />

                      <Bar
                        dataKey="wastedKg"
                        name="Discarded (kg)"
                        fill="#245B45"
                        radius={[6, 6, 0, 0]}
                        maxBarSize={42}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <div className="h-56 flex flex-col items-center justify-center border border-dashed border-[#DCE5DC] rounded-xl">
                  <Activity size={28} className="text-[#A0AEA4] mb-3" />
                  <p className="text-sm font-semibold text-[#52635A]">
                    No waste records yet
                  </p>
                  <p className="text-xs text-[#829087] mt-1">
                    Add waste logs to generate analytics.
                  </p>
                  <Link
                    to="/admin/wastage"
                    className={`${linkStyle} mt-4`}
                  >
                    Add Waste Record <ArrowRight size={13} />
                  </Link>
                </div>
              )}

              {/* WASTE SUMMARY */}

              <div className="grid grid-cols-2 gap-3 mt-5">
                <div className="rounded-xl bg-[#F6F8F5] p-4">
                  <p className="text-xs text-[#829087]">
                    Total Prepared
                  </p>
                  <h3 className="text-xl font-bold text-[#173D30] mt-1">
                    {ov?.totalPreparedKg ?? 0} kg
                  </h3>
                </div>

                <div className="rounded-xl bg-[#F6F8F5] p-4">
                  <p className="text-xs text-[#829087]">
                    Estimated Waste
                  </p>
                  <h3 className="text-xl font-bold text-[#173D30] mt-1">
                    {ov?.totalWastedKg ?? 0} kg
                  </h3>
                </div>
              </div>
            </div>

            {/* TODAY'S MENU */}

            <div className={`${panel} xl:col-span-5 p-6`}>
              <div className="flex items-center justify-between gap-2 mb-6">
                <div>
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-emerald-50 text-[#245B45]">
                      <Utensils size={18} />
                    </div>
                    <h3 className="font-bold text-[#173D30]">
                      Today's Published Menu
                    </h3>
                  </div>

                  <p className="text-xs text-[#829087] mt-2">
                    Meals scheduled for today
                  </p>
                </div>

                <Link to="/admin/menu" className={linkStyle}>
                  Edit <ArrowRight size={13} />
                </Link>
              </div>

              {data?.todayMeals?.length ? (
                <div className="space-y-3">
                  {data.todayMeals.map((meal: any) => (
                    <div
                      key={meal.id}
                      className="rounded-xl bg-[#F8FAF7] border border-[#E8EEE8] p-4 hover:border-[#B7CEBC] transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-xs font-bold text-[#245B45] uppercase">
                          {meal.mealType === "snacks"
                            ? "Evening Snacks"
                            : meal.mealType}
                        </span>

                        <span className="text-[11px] text-[#829087]">
                          {meal.timing}
                        </span>
                      </div>

                      <p className="text-sm font-medium text-[#26352D] leading-relaxed">
                        {(meal.dishes || [])
                          .map((dish: any) => dish.dishName)
                          .join(" · ") || "No dishes added"}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="h-48 flex flex-col items-center justify-center border border-dashed border-[#DCE5DC] rounded-xl">
                  <Utensils size={28} className="text-[#A0AEA4] mb-3" />
                  <p className="text-sm font-semibold text-[#52635A]">
                    No published meals
                  </p>
                  <p className="text-xs text-[#829087] mt-1">
                    Today's menu hasn't been published yet.
                  </p>
                  <Link
                    to="/admin/menu"
                    className={`${linkStyle} mt-4`}
                  >
                    Manage Menu <ArrowRight size={13} />
                  </Link>
                </div>
              )}

              {/* LOW STOCK */}

              {data?.lowStockItems?.length > 0 && (
                <div className="mt-4 rounded-xl bg-amber-50 border border-amber-200 p-4">
                  <div className="flex items-center gap-2 text-amber-800 mb-2">
                    <AlertTriangle size={16} />
                    <b className="text-xs">Low Stock Alert</b>
                  </div>

                  <p className="text-xs text-amber-900 leading-relaxed">
                    {data.lowStockItems
                      .map(
                        (item: any) =>
                          `${item.name} (${item.quantity} ${item.unit})`
                      )
                      .join(", ")}
                  </p>

                  <Link
                    to="/admin/inventory"
                    className="inline-flex items-center gap-1 text-xs font-bold text-amber-900 mt-3"
                  >
                    Manage Inventory <ArrowRight size={12} />
                  </Link>
                </div>
              )}
            </div>
          </section>

          {/* AI INSIGHTS */}

          <section className={`${panel} p-6`}>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div>
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-emerald-50 text-[#245B45]">
                    <Sparkles size={19} />
                  </div>

                  <h3 className="font-bold text-[#173D30]">
                    Important Insights & Pending Decisions
                  </h3>
                </div>

                <p className="text-xs text-[#829087] mt-2">
                  Signals based on currently available operational data
                </p>
              </div>

              <Link to="/admin/recommendations" className={linkStyle}>
                Explore Recommendations <ArrowRight size={13} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

              {/* FEEDBACK */}

              <div className="rounded-xl bg-[#F8FAF7] border border-[#E8EEE8] p-5">
                <div className="flex items-center gap-2 mb-3">
                  <MessageSquareHeart size={17} className="text-[#245B45]" />
                  <span className="text-[11px] font-bold tracking-wider text-[#245B45]">
                    FEEDBACK SIGNAL
                  </span>
                </div>

                <p className="text-sm text-[#52635A] leading-relaxed">
                  {ov?.mostDislikedDish &&
                  ov.mostDislikedDish.averageRating < 3.5
                    ? `${ov.mostDislikedDish.dishName} is averaging ${ov.mostDislikedDish.averageRating}/5. Review student feedback before the next menu rotation.`
                    : "No major negative dish-rating signal is currently available. Review student feedback for more insights."}
                </p>

                <Link
                  to="/admin/feedback"
                  className={`${linkStyle} mt-4`}
                >
                  Review Feedback <ArrowRight size={13} />
                </Link>
              </div>

              {/* WASTE */}

              <div className="rounded-xl bg-[#F8FAF7] border border-[#E8EEE8] p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Trash2 size={17} className="text-amber-700" />
                  <span className="text-[11px] font-bold tracking-wider text-amber-700">
                    WASTE SIGNAL
                  </span>
                </div>

                <p className="text-sm text-[#52635A] leading-relaxed">
                  {data?.dishWastage?.[0]
                    ? `Highest recorded discard is ${data.dishWastage[0].dishName} (${data.dishWastage[0].discardedKg} kg, ${data.dishWastage[0].wastePct}%).`
                    : "No dish-wise waste data is available. Log meal leftovers to unlock preparation insights."}
                </p>

                <Link
                  to="/admin/wastage"
                  className={`${linkStyle} mt-4`}
                >
                  Review Waste <ArrowRight size={13} />
                </Link>
              </div>

              {/* APPROVAL */}

              <div className="rounded-xl bg-[#F8FAF7] border border-[#E8EEE8] p-5">
                <div className="flex items-center gap-2 mb-3">
                  <ClipboardCheck size={17} className="text-[#245B45]" />
                  <span className="text-[11px] font-bold tracking-wider text-[#245B45]">
                    APPROVAL REQUIRED
                  </span>
                </div>

                <p className="text-sm text-[#52635A] leading-relaxed">
                  {data?.pendingDecisions?.length
                    ? `${data.pendingDecisions.length} recommendation(s) are waiting for admin approval. Menu changes require human approval.`
                    : "No pending recommendations are currently available for approval."}
                </p>

                <Link
                  to="/admin/recommendations"
                  className={`${linkStyle} mt-4`}
                >
                  Review Decisions <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </section>

          {/* QUICK NAVIGATION */}

          <section>
            <div className="mb-4">
              <p className="text-[11px] font-bold tracking-[0.15em] text-[#829087] uppercase">
                Manage Your Operations
              </p>
              <h2 className="text-lg font-bold text-[#173D30] mt-1">
                Quick Access
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

              {[
                {
                  title: "Menu Management",
                  description: "Create and publish meals",
                  icon: Utensils,
                  to: "/admin/menu",
                },
                {
                  title: "Inventory",
                  description: "Monitor ingredient stock",
                  icon: Package,
                  to: "/admin/inventory",
                },
                {
                  title: "Student Feedback",
                  description: "Understand student ratings",
                  icon: MessageSquareHeart,
                  to: "/admin/feedback",
                },
                {
                  title: "Food Wastage",
                  description: "Track discarded food",
                  icon: Trash2,
                  to: "/admin/wastage",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.title}
                    to={item.to}
                    className={`${panel} p-5 hover:border-[#B7CEBC] hover:shadow-md transition-all group`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#EAF3EC] flex items-center justify-center text-[#245B45] mb-4 group-hover:bg-[#245B45] group-hover:text-white transition-colors">
                      <Icon size={19} />
                    </div>

                    <h3 className="text-sm font-bold text-[#173D30]">
                      {item.title}
                    </h3>

                    <p className="text-xs text-[#829087] mt-1">
                      {item.description}
                    </p>

                    <div className="flex justify-end mt-3 text-[#245B45]">
                      <ArrowRight
                        size={16}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

        </>
      )}

      {/* FOOTER */}

      <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#E6ECE7]">
        <p className="text-[11px] text-[#829087]">
          NourishNet · Smart Mess Management System
        </p>

        <p className="text-[11px] text-[#829087]">
          Data shown is based on available system records.
        </p>
      </div>

    </PageTransition>
  );
}