"use client";
import { useState } from "react";

export default function StoreLayoutPage() {
  const [storeType, setStoreType] = useState("");
  const [dimensions, setDimensions] = useState("");
  const [goals, setGoals] = useState("");
  const [constraints, setConstraints] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generate = async () => {
    if (!storeType.trim()) { setError("Please describe your store."); return; }
    setError(""); setLoading(true); setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `You are an expert retail store designer and floor plan optimizer. Generate a detailed retail store layout and floor plan optimization for:

Store Type / Business: ${storeType}
Store Dimensions: ${dimensions || "Not specified"}
Primary Business Goals: ${goals || "Maximize sales and customer flow"}
Space Constraints: ${constraints || "Standard retail footprint"}

Include:
1. Overall floor plan with named zones (entrance, checkout, high-traffic, secondary)
2. Fixture placement recommendations (shelving, display units, fitting rooms, counters)
3. Customer flow path (entry → browsing → selection → checkout)
4. Product category zone assignments with rationale
5. High-margin vs. high-traffic product placement strategy
6. Staff zone and back-of-house suggestions
7. Checkout counter placement and queue management
8. Visual merchandising hotspots
9. Accessibility and ADA compliance notes
10. Seasonal / promotional floor space allocation
11. Estimated space allocation percentages per zone

Format as markdown with ASCII floor plan layout, tables for zone assignments, and numbered recommendations.`,
        }),
      });
      const data = await res.json();
      if (data.output) setOutput(data.output);
      else setError(data.error || "Generation failed.");
    } catch { setError("Network error."); } finally { setLoading(false); }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <h1 className="text-3xl md:text-4xl font-bold text-yellow-400 mb-2">🏪 Retail Store Layout & Floor Plan Optimizer</h1>
        <p className="text-gray-400 text-lg mb-10">Generate optimized retail floor plans, zone layouts, and customer flow strategies with AI.</p>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Store Type / Business Description</label>
              <textarea className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-500 resize-none" rows={3} placeholder="e.g. 2,000 sq ft boutique clothing store, high-end electronics..." value={storeType} onChange={e => setStoreType(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Store Dimensions / Square Footage</label>
              <input type="text" className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-500" placeholder="e.g. 40ft x 50ft (2,000 sq ft), L-shaped, open floor..." value={dimensions} onChange={e => setDimensions(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Primary Goals</label>
              <input type="text" className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-500" placeholder="e.g. Maximize conversion, highlight premium products..." value={goals} onChange={e => setGoals(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Constraints / Special Requirements</label>
              <input type="text" className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-500" placeholder="e.g. ADA requirements, limited entrance width, refrigeration..." value={constraints} onChange={e => setConstraints(e.target.value)} />
            </div>
            {error && <div className="bg-red-900/30 border border-red-700 rounded-xl px-4 py-3 text-red-300 text-sm">{error}</div>}
            <button onClick={generate} disabled={loading} className="w-full py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 transition-all disabled:opacity-50 shadow-lg shadow-yellow-500/20">
              {loading ? "Optimizing Layout..." : "Generate Store Layout"}
            </button>
          </div>
          <div>
            {loading && <div className="bg-gray-800/40 border border-gray-700 rounded-xl p-8 text-center"><div className="text-yellow-400 text-4xl mb-4 animate-spin">⚙️</div><p className="text-gray-400">Designing your floor plan...</p></div>}
            {!loading && !output && <div className="bg-gray-800/20 border border-gray-800 rounded-xl p-8 text-center"><div className="text-gray-600 text-5xl mb-4">📐</div><p className="text-gray-500 text-sm">Your floor plan will appear here</p></div>}
            {output && <div className="bg-gray-800/60 border border-gray-700 rounded-xl p-6 overflow-auto max-h-[600px]"><div className="prose prose-invert prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: output }} /></div>}
          </div>
        </div>
      </div>
    </main>
  );
}
