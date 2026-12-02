import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Users, Building2, Star, Trash2, MessageSquareHeart, AlertTriangle, Shield, ArrowRight } from "lucide-react";
import { apiRequest } from "../../../../api/client";
import { PageTransition, NourishLoader } from "../../../../components/motion/MotionPrimitives";

export function SystemOverviewPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest<{ data: any }>("/super/overview")
      .then(res => setData(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <NourishLoader label="Loading platform overview..." />;

  const s = data?.stats || {};

  return (
    <PageTransition className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#EAF3EC] text-[#16865A]">
            <Shield size={12} /> SUPER ADMIN · DEMO PLATFORM OVERVIEW
          </span>
          <h1 className="font-['Manrope'] font-extrabold text-3xl text-[#123B2A] mt-1.5">System Overview</h1>
          <p className="text-sm text-[#5F6F66] mt-1">
            Platform-wide monitoring across student accounts, mess administrators, dining halls, and demo analytics.
          </p>
        </div>
        <div className="flex gap-2.5">
          <Link
            to="/super/users"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#123B2A] hover:bg-[#16865A] text-white text-xs font-semibold transition"
          >
            Manage Users <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-[#E2EAE3] rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs font-bold text-[#5F6F66]">
            <span>TOTAL ACCOUNTS</span>
            <Users size={16} className="text-[#16865A]" />
          </div>
          <p className="font-['Manrope'] font-extrabold text-2xl text-[#123B2A] mt-2">{s.totalUsers ?? 0}</p>
          <p className="text-xs text-[#5F6F66] mt-1">
            {s.studentsCount ?? 0} students · {s.adminsCount ?? 0} mess admins
          </p>
        </div>

        <div className="bg-white border border-[#E2EAE3] rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs font-bold text-[#5F6F66]">
            <span>MESS FACILITIES</span>
            <Building2 size={16} className="text-[#16865A]" />
          </div>
          <p className="font-['Manrope'] font-extrabold text-2xl text-[#123B2A] mt-2">{s.totalMesses ?? 0}</p>
          <p className="text-xs text-[#5F6F66] mt-1">{s.publishedMealsCount ?? 0} published meal slots</p>
        </div>

        <div className="bg-white border border-[#E2EAE3] rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs font-bold text-[#5F6F66]">
            <span>PLATFORM RATING</span>
            <Star size={16} className="text-[#D6B36A]" />
          </div>
          <p className="font-['Manrope'] font-extrabold text-2xl text-[#123B2A] mt-2">{s.avgRating ?? 0} / 5</p>
          <p className="text-xs text-[#5F6F66] mt-1">{s.totalFeedback ?? 0} feedback submissions</p>
        </div>

        <div className="bg-white border border-[#E2EAE3] rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs font-bold text-[#5F6F66]">
            <span>DEMO WASTE & ALERTS</span>
            <Trash2 size={16} className="text-amber-600" />
          </div>
          <p className="font-['Manrope'] font-extrabold text-2xl text-[#123B2A] mt-2">{s.totalWasteKg ?? 0} kg</p>
          <p className="text-xs text-amber-700 mt-1 flex items-center gap-1">
            <AlertTriangle size={12} /> {s.lowStockCount ?? 0} low-stock alerts
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white border border-[#E2EAE3] rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-['Manrope'] font-bold text-lg text-[#123B2A]">Registered Mess Facilities</h2>
            <Link to="/super/messes" className="text-xs font-semibold text-[#16865A] hover:underline">
              Manage →
            </Link>
          </div>
          <div className="space-y-2.5">
            {(data?.messes || []).map((m: any) => (
              <div key={m.id} className="p-3.5 rounded-xl bg-[#F7F8F3] border border-[#E2EAE3] flex items-center justify-between">
                <div>
                  <p className="font-bold text-sm text-[#123B2A]">{m.name}</p>
                  <p className="text-xs text-[#5F6F66]">{m.institution} · {m.campus} ({m.city})</p>
                </div>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#EAF3EC] text-[#16865A]">Active</span>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white border border-[#E2EAE3] rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-['Manrope'] font-bold text-lg text-[#123B2A] flex items-center gap-2">
              <MessageSquareHeart size={17} className="text-[#16865A]" /> Latest Campus Feedback
            </h2>
            <Link to="/super/analytics" className="text-xs font-semibold text-[#16865A] hover:underline">
              Analytics →
            </Link>
          </div>
          <div className="space-y-2.5">
            {(data?.recentFeedback || []).map((f: any) => (
              <div key={f.id} className="p-3 rounded-xl bg-[#F7F8F3] border border-[#E2EAE3] flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-bold text-xs text-[#123B2A] truncate">{f.dishName || "Meal Feedback"}</p>
                  <p className="text-[11px] text-[#5F6F66] truncate">{f.comments || "No comment"}</p>
                </div>
                <span className="text-xs font-bold text-[#123B2A] shrink-0">{f.rating}/5 ★</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
