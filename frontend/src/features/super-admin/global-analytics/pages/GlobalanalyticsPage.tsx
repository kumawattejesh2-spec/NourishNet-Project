import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { apiRequest } from "../../../../api/client";
import { PageTransition } from "../../../../components/motion/MotionPrimitives";

export function GlobalanalyticsPage() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    apiRequest<{ data: any }>("/super/overview")
      .then(res => setData(res.data))
      .catch(() => {});
  }, []);

  const stats = data?.stats || {};
  const chartData = [
    { name: "Students", count: stats.studentsCount ?? 0 },
    { name: "Mess Admins", count: stats.adminsCount ?? 0 },
    { name: "Feedback", count: stats.totalFeedback ?? 0 },
    { name: "Published Meals", count: stats.publishedMealsCount ?? 0 },
    { name: "Low Stock", count: stats.lowStockCount ?? 0 }
  ];

  return (
    <PageTransition className="space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-[#16865A]">PLATFORM INTELLIGENCE · DEMO DATA</p>
        <h1 className="font-['Manrope'] font-extrabold text-2xl sm:text-3xl text-[#123B2A] mt-1">Global Platform Analytics</h1>
        <p className="text-sm text-[#5F6F66] mt-1">Cross-mess operational summary derived from the centralized demo store.</p>
      </div>

      <div className="bg-white border border-[#E2EAE3] rounded-2xl p-6">
        <h2 className="font-['Manrope'] font-bold text-lg text-[#123B2A] mb-4">Platform Metrics Distribution</h2>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2EAE3" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#4D5D54" }} />
              <YAxis tick={{ fontSize: 12, fill: "#4D5D54" }} />
              <Tooltip />
              <Bar dataKey="count" fill="#16865A" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </PageTransition>
  );
}
