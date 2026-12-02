import { useEffect, useState } from "react";
import { Sparkles, Check, X, Edit3, RefreshCw, Send, History } from "lucide-react";
import { apiRequest } from "../../../../api/client";
import { useToast } from "../../../../app/ToastContext";

export function RecommendationsPage() {
  const { showToast } = useToast();
  const [data, setData] = useState<any>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [mealType, setMealType] = useState<"breakfast" | "lunch" | "snacks" | "dinner">("lunch");
  const [serviceDate, setServiceDate] = useState(new Date().toISOString().split("T")[0]);
  const [expectedStudents, setExpectedStudents] = useState(420);
  const [loading, setLoading] = useState(true);
  const [simulatingStage, setSimulatingStage] = useState("");
  const [publishing, setPublishing] = useState(false);
  const [adminNote, setAdminNote] = useState("");

  const fetchRecommendations = async (animate = false) => {
    setLoading(true);
    if (animate) {
      const stages = [
        "Reading student food preferences...",
        "Evaluating feedback ratings & quick tags...",
        "Checking ingredient availability in inventory...",
        "Analyzing menu variety & food waste records..."
      ];
      for (const st of stages) {
        setSimulatingStage(st);
        await new Promise(r => setTimeout(r, 320));
      }
    }
    try {
      const [recRes, histRes] = await Promise.all([
        apiRequest<{ data: any }>(
          `/admin/recommendations/generate?mealType=${mealType}&serviceDate=${serviceDate}&expectedStudents=${expectedStudents}`,
          { method: "POST" }
        ),
        apiRequest<{ data: { history: any[] } }>("/admin/recommendations/history")
      ]);
      setData(recRes.data || null);
      setHistory(histRes.data?.history || []);
      if (animate) showToast("Smart menu recommendation generated (AI Simulation — Demo Mode).", "success");
    } catch (e: any) {
      showToast(e?.message || "Failed to generate recommendations", "error");
    } finally {
      setLoading(false);
      setSimulatingStage("");
    }
  };

  useEffect(() => {
    fetchRecommendations();
  }, [mealType, serviceDate]);

  const handleDecision = async (decision: "accepted" | "rejected" | "modified") => {
    const recId = data?.recommendation?.id;
    if (!recId) return;
    try {
      await apiRequest(`/admin/recommendations/${recId}/decision`, {
        method: "PATCH",
        body: JSON.stringify({ decision, adminNote })
      });
      showToast(`Recommendation marked as ${decision}.`, "success");
      const histRes = await apiRequest<{ data: { history: any[] } }>("/admin/recommendations/history");
      setHistory(histRes.data?.history || []);
    } catch (err: any) {
      showToast(err?.message || "Failed to record decision", "error");
    }
  };

  const handleApproveAndPublish = async () => {
    if (!data?.recommendation?.dishes?.length) return;
    setPublishing(true);
    try {
      await apiRequest("/admin/menu", {
        method: "POST",
        body: JSON.stringify({
          serviceDate,
          mealType,
          status: "published",
          dishes: data.recommendation.dishes.map((d: any) => ({
            dishId: d.id,
            dishName: d.name,
            category: d.category,
            plannedQuantity: d.estimatedPortions
          }))
        })
      });
      if (data.recommendation.id) {
        await apiRequest(`/admin/recommendations/${data.recommendation.id}/decision`, {
          method: "PATCH",
          body: JSON.stringify({ decision: "accepted", adminNote: adminNote || "Approved & published to menu" })
        });
      }
      showToast(`Approved and published ${mealType} menu for ${serviceDate}!`, "success");
      const histRes = await apiRequest<{ data: { history: any[] } }>("/admin/recommendations/history");
      setHistory(histRes.data?.history || []);
    } catch (err: any) {
      showToast(err?.message || "Failed to publish menu", "error");
    } finally {
      setPublishing(false);
    }
  };

  const rec = data?.recommendation;

  return (
    <div className="space-y-7">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#245B45]">EXPLAINABLE MENU RECOMMENDATION ENGINE</p>
          <h1 className="font-['Manrope'] font-extrabold text-2xl sm:text-3xl text-[#173D30] mt-1">
            AI Menu Recommendations
          </h1>
          <p className="text-sm text-[#5F6F66] mt-1">
            Combines feedback ratings, live Jaipur weather, inventory stock, and waste history. Administrator approval is required before publishing.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 items-center">
          <input
            type="date"
            value={serviceDate}
            onChange={e => setServiceDate(e.target.value)}
            className="px-3 py-2 rounded-xl border border-[#D4DFD6] text-xs font-semibold bg-white"
          />
          <select
            value={mealType}
            onChange={e => setMealType(e.target.value as any)}
            className="px-3 py-2 rounded-xl border border-[#D4DFD6] text-xs font-semibold bg-white"
          >
            <option value="breakfast">Breakfast</option>
            <option value="lunch">Lunch</option>
            <option value="snacks">High Tea</option>
            <option value="dinner">Dinner</option>
          </select>
          <input
            type="number"
            min={50}
            max={2000}
            value={expectedStudents}
            onChange={e => setExpectedStudents(Number(e.target.value))}
            aria-label="Expected students"
            className="w-24 px-3 py-2 rounded-xl border border-[#D4DFD6] text-xs font-semibold bg-white"
          />
          <button
            type="button"
            onClick={() => fetchRecommendations(true)}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#123B2A] hover:bg-[#16865A] text-white text-xs font-bold transition disabled:opacity-60"
          >
            <Sparkles size={14} className={loading ? "animate-spin" : ""} />
            {loading ? "Generating..." : "GENERATE SMART MENU"}
          </button>
        </div>
      </div>

      {simulatingStage && (
        <div className="bg-[#EAF3EC] border border-[#16865A]/30 rounded-2xl p-4 flex items-center gap-3 text-xs font-semibold text-[#123B2A]">
          <RefreshCw size={15} className="animate-spin text-[#16865A]" />
          <span>AI Simulation — Demo Mode: {simulatingStage}</span>
        </div>
      )}

      {/* Why This Menu Panel */}
      <section className="bg-[#EAF3EC] border border-[#BFE0C7] rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[#173D30]">
            <Sparkles size={19} className="text-[#245B45]" />
            <h2 className="font-['Manrope'] font-bold text-lg">WHY THIS MENU?</h2>
          </div>
          <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-white text-[#16865A] border border-[#CBE0D0]">
            AI Simulation — Demo Mode · Rule-Based Engine
          </span>
        </div>

        <p className="text-sm text-[#173D30] leading-relaxed">
          {rec?.explanation || "Evaluating signals from feedback, weather, inventory, and waste…"}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {(rec?.factors || []).map((f: any) => (
            <div key={f.key} className="bg-white/85 border border-[#CBE0D0] rounded-xl p-3.5">
              <div className="flex items-center justify-between text-xs font-bold text-[#173D30]">
                <span>{f.label}</span>
                <span>{Math.round((f.impact || 0) * 100)}%</span>
              </div>
              <p className="text-[11px] text-[#4D6357] mt-1">{f.detail}</p>
            </div>
          ))}
        </div>

        {rec?.suggestions?.length > 0 && (
          <div className="pt-2 space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#245B45]">DATA-GROUNDED ACTION SIGNALS</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {rec.suggestions.map((s: any) => (
                <div key={s.id} className="bg-white border border-[#D4E6D8] rounded-xl p-3 text-xs">
                  <b className="text-[#173D30] block">{s.text}</b>
                  <span className="text-[#5F6F66]">{s.reason}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Proposed Dish Composition & Approval Bar */}
      <section className="bg-white border border-[#E2EAE3] rounded-2xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-['Manrope'] font-bold text-lg text-[#173D30]">Suggested Menu Composition</h2>
            <p className="text-xs text-[#5F6F66]">
              Estimated portions for {expectedStudents} students on {serviceDate} ({mealType})
            </p>
          </div>
          <button
            type="button"
            onClick={handleApproveAndPublish}
            disabled={publishing || !rec?.dishes?.length}
            className="inline-flex items-center gap-2 bg-[#245B45] hover:bg-[#173D30] disabled:opacity-50 text-white text-xs font-semibold px-5 py-2.5 rounded-xl transition"
          >
            <Send size={14} /> {publishing ? "Publishing…" : "Approve & Publish to Student Portal"}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {(rec?.dishes || []).map((dish: any) => (
            <div key={dish.id} className="flex items-center justify-between p-4 rounded-xl bg-[#FAF8F1] border border-[#E2EAE3]">
              <div>
                <b className="text-sm text-[#173D30] block">{dish.name}</b>
                <span className="text-xs text-[#5F6F66]">
                  Category: {dish.category} · Score: {dish.score} · Waste ratio: {Math.round((dish.recentWasteRatio || 0) * 100)}%
                </span>
              </div>
              <div className="text-right">
                <span className="text-sm font-bold text-[#245B45]">{dish.estimatedPortions} portions</span>
                <small className="block text-[11px] text-[#5F6F66]">
                  Stock: {dish.inventoryAvailable ? "Available" : "Low"}
                </small>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-3 border-t border-[#EEF2EE] flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
          <input
            type="text"
            value={adminNote}
            onChange={e => setAdminNote(e.target.value)}
            placeholder="Optional decision note for audit history…"
            className="flex-1 px-3.5 py-2 border border-[#D4DFD6] rounded-xl text-xs"
          />
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleDecision("accepted")}
              className="inline-flex items-center gap-1 px-3.5 py-2 bg-[#EAF3EC] text-[#173D30] text-xs font-semibold rounded-xl"
            >
              <Check size={14} /> Accept
            </button>
            <button
              type="button"
              onClick={() => handleDecision("modified")}
              className="inline-flex items-center gap-1 px-3.5 py-2 border border-[#D4DFD6] text-[#173D30] text-xs font-semibold rounded-xl"
            >
              <Edit3 size={14} /> Modify
            </button>
            <button
              type="button"
              onClick={() => handleDecision("rejected")}
              className="inline-flex items-center gap-1 px-3.5 py-2 border border-red-200 text-red-700 text-xs font-semibold rounded-xl"
            >
              <X size={14} /> Reject
            </button>
          </div>
        </div>
      </section>

      {/* Recommendations History */}
      <section className="bg-white border border-[#E2EAE3] rounded-2xl p-6 space-y-3">
        <div className="flex items-center gap-2">
          <History size={17} className="text-[#245B45]" />
          <h3 className="font-['Manrope'] font-bold text-base text-[#173D30]">AI Recommendations Decision History</h3>
        </div>

        {history.length === 0 ? (
          <p className="text-xs text-[#5F6F66]">No recommendation history recorded yet.</p>
        ) : (
          <div className="divide-y divide-[#F0F4F0]">
            {history.slice(0, 8).map(h => (
              <div key={h.id} className="py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div>
                  <b className="text-[#173D30]">{h.title}</b>
                  <p className="text-[#5F6F66]">{h.adminNote || h.summary}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FAF8F1] border border-[#E2EAE3] capitalize">{h.category}</span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full font-bold uppercase ${
                      h.status === "accepted"
                        ? "bg-[#EAF3EC] text-[#173D30]"
                        : h.status === "rejected"
                          ? "bg-red-50 text-red-700"
                          : "bg-amber-50 text-amber-800"
                    }`}
                  >
                    {h.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
