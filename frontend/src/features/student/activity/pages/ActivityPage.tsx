import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Star, MessageSquareHeart, Clock } from "lucide-react";
import { apiRequest } from "../../../../api/client";
import { useAuth } from "../../../../app/AuthContext";
import { PageTransition } from "../../../../components/motion/MotionPrimitives";

export function ActivityPage() {
  const { user } = useAuth();
  const [localHistory, setLocalHistory] = useState<Array<{ mealType: string; dishName: string; rating: number; createdAt: string }>>([]);
  const [serverFeedback, setServerFeedback] = useState<any[]>([]);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("nourishnet-submitted-history");
      if (raw) setLocalHistory(JSON.parse(raw));
    } catch {
      // ignore
    }
    if (user) {
      apiRequest<{ data: { feedbackHistory?: any[] } }>("/student/activity")
        .then(r => setServerFeedback(r.data?.feedbackHistory || []))
        .catch(() => {});
    }
  }, [user]);

  const combined = serverFeedback.length > 0 ? serverFeedback : localHistory;

  return (
    <PageTransition className="max-w-4xl space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#16865A]">STUDENT ACTIVITY</p>
          <h1 className="font-['Manrope'] font-extrabold text-3xl text-[#123B2A] mt-1">My Dining Feedback</h1>
          <p className="text-sm text-[#5F6F66] mt-1">Recent dish ratings and feedback submitted from your session.</p>
        </div>
        <Link
          to="/student/feedback"
          className="inline-flex items-center gap-2 bg-[#123B2A] hover:bg-[#16865A] text-white font-semibold text-sm px-4 py-2.5 rounded-xl transition"
        >
          <MessageSquareHeart size={15} /> Rate a Dish
        </Link>
      </div>

      {combined.length === 0 ? (
        <div className="bg-white border border-dashed border-[#CBD8CE] rounded-2xl p-10 text-center space-y-2">
          <Clock size={26} className="mx-auto text-[#7A8A80]" />
          <h2 className="font-bold text-base text-[#123B2A]">No feedback submitted yet</h2>
          <p className="text-sm text-[#5F6F66]">Rate a dish from Today’s Menu to see your activity history here.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {combined.map((item, idx) => (
            <div key={idx} className="bg-white border border-[#E2EAE3] rounded-2xl p-4 flex items-center justify-between gap-4">
              <div>
                <p className="font-bold text-sm text-[#123B2A]">{item.dishName || "Meal Feedback"}</p>
                <p className="text-xs text-[#5F6F66] capitalize mt-0.5">
                  {item.mealType === "snacks" ? "High Tea" : item.mealType} · {new Date(item.createdAt).toLocaleString("en-IN")}
                </p>
                {item.comments && <p className="text-xs text-[#4D5D54] mt-1">“{item.comments}”</p>}
              </div>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FFF8EB] border border-[#F59E0B]/30 text-xs font-bold text-[#123B2A]">
                <Star size={13} className="fill-[#D6B36A] text-[#D6B36A]" /> {item.rating}/5
              </span>
            </div>
          ))}
        </div>
      )}
    </PageTransition>
  );
}
