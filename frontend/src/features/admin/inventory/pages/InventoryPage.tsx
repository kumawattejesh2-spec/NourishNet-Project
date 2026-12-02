import { useState, useEffect, useMemo } from "react";
import { Plus, AlertCircle, Check, Boxes, Search, Trash2, Sparkles, Loader2 } from "lucide-react";
import { apiRequest } from "../../../../api/client";
import { useToast } from "../../../../app/ToastContext";
import { PageTransition, NourishLoader } from "../../../../components/motion/MotionPrimitives";

export function InventoryPage() {
  const { showToast } = useToast();
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name: "", category: "Grains", quantity: 100, unit: "kg", reorderLevel: 25 });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editQty, setEditQty] = useState(0);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  // Simulated AI Inventory Analysis
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisStage, setAnalysisStage] = useState("");
  const [analysis, setAnalysis] = useState<any>(null);

  useEffect(() => {
    loadInventory();
  }, []);

  const loadInventory = async () => {
    try {
      const res = await apiRequest<{ success: boolean; data: { items: any[] } }>("/inventory");
      if (res.data?.items) setItems(res.data.items);
    } catch (e: any) {
      showToast(e?.message || "Failed to load inventory", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiRequest("/inventory", {
        method: "POST",
        body: JSON.stringify(form)
      });
      showToast(`${form.name} added to inventory.`, "success");
      setShowAdd(false);
      setForm({ name: "", category: "Grains", quantity: 100, unit: "kg", reorderLevel: 25 });
      loadInventory();
    } catch (err: any) {
      showToast(err?.message || "Failed to add inventory item", "error");
    }
  };

  const handleUpdateStock = async (id: string) => {
    try {
      await apiRequest(`/inventory/${id}/stock`, {
        method: "PUT",
        body: JSON.stringify({ quantity: editQty })
      });
      showToast("Stock level updated.", "success");
      setEditingId(null);
      loadInventory();
    } catch (err: any) {
      showToast(err?.message || "Failed to update stock", "error");
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Delete "${name}" from inventory?`)) return;
    try {
      await apiRequest(`/inventory/${id}`, { method: "DELETE" });
      showToast(`${name} removed from inventory.`, "success");
      loadInventory();
    } catch (err: any) {
      showToast(err?.message || "Failed to delete item", "error");
    }
  };

  const handleAnalyseInventory = async () => {
    setAnalyzing(true);
    const stages = [
      "Scanning current demo stock levels...",
      "Cross-checking ingredients with weekly mess menu...",
      "Detecting shortages & generating restock plan..."
    ];
    for (const s of stages) {
      setAnalysisStage(s);
      await new Promise(r => setTimeout(r, 380));
    }
    try {
      const res = await apiRequest<{ data: { analysis: any } }>("/inventory/ai-analysis");
      setAnalysis(res.data?.analysis || null);
      showToast("Inventory intelligence report generated (Demo Mode).", "success");
    } catch (err: any) {
      showToast(err?.message || "Failed to analyse inventory", "error");
    } finally {
      setAnalyzing(false);
      setAnalysisStage("");
    }
  };

  const categories = useMemo(() => ["all", ...new Set(items.map(i => i.category))], [items]);

  const filteredItems = useMemo(() => {
    return items.filter(i => {
      if (categoryFilter !== "all" && i.category !== categoryFilter) return false;
      if (search && !i.name.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [items, categoryFilter, search]);

  const outOfStockCount = items.filter(i => i.quantity <= 0).length;
  const lowStockCount = items.filter(i => i.quantity > 0 && i.quantity <= i.reorderLevel).length;
  const healthyCount = items.filter(i => i.quantity > i.reorderLevel).length;

  return (
    <PageTransition className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#16865A]">STOCKS & INGREDIENTS · DEMO DATA</p>
          <h1 className="font-['Manrope'] font-extrabold text-2xl sm:text-3xl text-[#123B2A] mt-1">
            Mess Inventory Management
          </h1>
          <p className="text-sm text-[#5F6F66] mt-1">
            Track demo ingredient quantities mapped to the weekly mess menu, reorder thresholds, and restocking alerts.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 self-start">
          <button
            type="button"
            onClick={handleAnalyseInventory}
            disabled={analyzing}
            className="inline-flex items-center gap-2 bg-[#EAF3EC] hover:bg-[#dcecdf] border border-[#16865A]/30 text-[#123B2A] text-xs font-bold px-4 py-2.5 rounded-xl transition disabled:opacity-60"
          >
            {analyzing ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} className="text-[#16865A]" />}
            {analyzing ? "Analysing..." : "ANALYSE INVENTORY"}
          </button>
          <button
            type="button"
            onClick={() => setShowAdd(s => !s)}
            className="inline-flex items-center gap-2 bg-[#123B2A] hover:bg-[#16865A] text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition"
          >
            <Plus size={15} /> {showAdd ? "Close Form" : "Add Ingredient"}
          </button>
        </div>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-[#E2EAE3] rounded-2xl p-4">
          <p className="text-[11px] font-bold uppercase text-[#5F6F66]">Tracked Ingredients (Demo)</p>
          <p className="font-['Manrope'] font-extrabold text-2xl text-[#123B2A] mt-1">{items.length}</p>
        </div>
        <div className="bg-white border border-[#E2EAE3] rounded-2xl p-4">
          <p className="text-[11px] font-bold uppercase text-[#16865A]">Adequate Stock</p>
          <p className="font-['Manrope'] font-extrabold text-2xl text-[#123B2A] mt-1">{healthyCount}</p>
        </div>
        <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-4">
          <p className="text-[11px] font-bold uppercase text-amber-800">Low-Stock Alerts</p>
          <p className="font-['Manrope'] font-extrabold text-2xl text-amber-900 mt-1">{lowStockCount}</p>
        </div>
        <div className="bg-red-50/70 border border-red-200 rounded-2xl p-4">
          <p className="text-[11px] font-bold uppercase text-red-700">Out of Stock</p>
          <p className="font-['Manrope'] font-extrabold text-2xl text-red-800 mt-1">{outOfStockCount}</p>
        </div>
      </div>

      {analyzing && (
        <div className="bg-[#EAF3EC] border border-[#16865A]/30 rounded-2xl p-4 flex items-center gap-3 text-xs font-semibold text-[#123B2A]">
          <Loader2 size={16} className="animate-spin text-[#16865A]" />
          <span>AI Simulation — Demo Mode: {analysisStage}</span>
        </div>
      )}

      {analysis && !analyzing && (
        <div className="bg-white border border-[#16865A]/40 rounded-2xl p-5 space-y-4 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#EAF3EC] text-[#16865A]">
                <Sparkles size={11} /> {analysis.label}
              </span>
              <h2 className="font-['Manrope'] font-bold text-lg text-[#123B2A] mt-1">Inventory Intelligence Report</h2>
              <p className="text-xs text-[#5F6F66]">{analysis.summary}</p>
            </div>
            <button
              type="button"
              onClick={() => setAnalysis(null)}
              className="text-xs font-semibold text-[#5F6F66] hover:text-[#123B2A]"
            >
              Dismiss
            </button>
          </div>

          {analysis.restockSuggestions?.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {analysis.restockSuggestions.map((s: any, idx: number) => (
                <div key={idx} className="rounded-xl bg-[#F7F8F3] border border-[#E2EAE3] p-3.5 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-[#123B2A]">{s.ingredient}</span>
                    <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${s.urgency === "critical" ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-800"}`}>
                      {s.urgency} · Order {s.recommendedOrder}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#5F6F66]">Current: {s.current} · {s.reason}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {showAdd && (
        <form
          onSubmit={handleAdd}
          className="bg-white border border-[#E2EAE3] rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 items-end"
        >
          <label className="block space-y-1 lg:col-span-2">
            <span className="text-xs font-semibold text-[#26352D]">Ingredient Name</span>
            <input
              type="text"
              required
              placeholder="e.g. Mustard Seeds"
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              className="w-full px-3 py-2 border border-[#D4DFD6] rounded-xl text-xs"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-xs font-semibold text-[#26352D]">Category</span>
            <input
              type="text"
              required
              placeholder="e.g. Spices"
              value={form.category}
              onChange={e => setForm({ ...form, category: e.target.value })}
              className="w-full px-3 py-2 border border-[#D4DFD6] rounded-xl text-xs"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-xs font-semibold text-[#26352D]">Quantity</span>
            <input
              type="number"
              min={0}
              required
              value={form.quantity}
              onChange={e => setForm({ ...form, quantity: Number(e.target.value) })}
              className="w-full px-3 py-2 border border-[#D4DFD6] rounded-xl text-xs"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-xs font-semibold text-[#26352D]">Unit</span>
            <input
              type="text"
              required
              placeholder="kg or L"
              value={form.unit}
              onChange={e => setForm({ ...form, unit: e.target.value })}
              className="w-full px-3 py-2 border border-[#D4DFD6] rounded-xl text-xs"
            />
          </label>
          <div className="flex gap-2 items-end">
            <label className="block space-y-1 flex-1">
              <span className="text-xs font-semibold text-[#26352D]">Min Stock</span>
              <input
                type="number"
                min={0}
                required
                value={form.reorderLevel}
                onChange={e => setForm({ ...form, reorderLevel: Number(e.target.value) })}
                className="w-full px-3 py-2 border border-[#D4DFD6] rounded-xl text-xs"
              />
            </label>
            <button
              type="submit"
              className="bg-[#123B2A] hover:bg-[#16865A] text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition"
            >
              Save
            </button>
          </div>
        </form>
      )}

      {/* Search & Category Filter */}
      <div className="bg-white border border-[#E2EAE3] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7A8A80]" />
          <input
            type="text"
            placeholder="Search ingredients..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border border-[#D4DFD6] rounded-xl text-xs"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={e => setCategoryFilter(e.target.value)}
          className="px-3 py-2 border border-[#D4DFD6] rounded-xl text-xs font-semibold bg-white"
        >
          {categories.map(c => (
            <option key={c} value={c}>
              {c === "all" ? "All Categories" : c}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <NourishLoader label="Loading mess inventory..." />
      ) : filteredItems.length === 0 ? (
        <div className="bg-white border border-dashed border-[#CBD8CE] rounded-2xl p-10 text-center">
          <Boxes size={28} className="mx-auto text-[#7B8E82] mb-2" />
          <h3 className="font-bold text-base text-[#123B2A]">No matching inventory items</h3>
          <p className="text-sm text-[#5F6F66] mt-1">Adjust your search or add kitchen ingredients to track stock.</p>
        </div>
      ) : (
        <div className="bg-white border border-[#E2EAE3] rounded-2xl overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs min-w-[680px]">
            <thead>
              <tr className="bg-[#F7F8F3] border-b border-[#E2EAE3] text-[#5F6F66] uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4 font-bold">Ingredient</th>
                <th className="py-3 px-4 font-bold">Category</th>
                <th className="py-3 px-4 font-bold">Current Stock</th>
                <th className="py-3 px-4 font-bold">Min Stock</th>
                <th className="py-3 px-4 font-bold">Status</th>
                <th className="py-3 px-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0F4F0]">
              {filteredItems.map(item => {
                const isOut = item.quantity <= 0;
                const isLow = item.quantity > 0 && item.quantity <= item.reorderLevel;
                return (
                  <tr key={item.id} className="hover:bg-[#F7F8F3]/60 transition-colors">
                    <td className="py-3 px-4 font-bold text-[#123B2A]">{item.name}</td>
                    <td className="py-3 px-4 text-[#5F6F66]">{item.category}</td>
                    <td className="py-3 px-4 font-bold text-[#123B2A]">
                      {editingId === item.id ? (
                        <div className="inline-flex items-center gap-1.5">
                          <input
                            type="number"
                            min={0}
                            value={editQty}
                            onChange={e => setEditQty(Number(e.target.value))}
                            className="w-20 px-2 py-1 border border-[#D4DFD6] rounded-lg text-xs"
                          />
                          <button
                            type="button"
                            onClick={() => handleUpdateStock(item.id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#123B2A] text-white rounded-lg text-xs font-semibold"
                          >
                            <Check size={12} /> Save
                          </button>
                        </div>
                      ) : (
                        <>
                          {item.quantity} {item.unit}
                        </>
                      )}
                    </td>
                    <td className="py-3 px-4 text-[#5F6F66]">
                      {item.reorderLevel} {item.unit}
                    </td>
                    <td className="py-3 px-4">
                      {isOut ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-red-100 text-red-800 border border-red-200 text-[11px] font-bold">
                          <AlertCircle size={12} /> Out of Stock
                        </span>
                      ) : isLow ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-[11px] font-semibold">
                          <AlertCircle size={12} /> Low Stock
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#EAF2E9] text-[#16865A] text-[11px] font-semibold">
                          Adequate
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right space-x-3">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(item.id);
                          setEditQty(item.quantity);
                        }}
                        className="text-xs font-bold text-[#16865A] hover:underline"
                      >
                        Update
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id, item.name)}
                        className="text-xs font-bold text-red-600 hover:underline inline-flex items-center gap-1"
                      >
                        <Trash2 size={12} /> Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </PageTransition>
  );
}
