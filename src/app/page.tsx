"use client";
import { useState } from "react";

function Page() {
  const [details, setDetails] = useState("");const [goal, setGoal] = useState("Maintenance");const [restrictions, setRestrictions] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!details.trim()) { setError("Please provide your personal details."); return; }
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ details, goal, restrictions }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const btnClass = loading
    ? "px-8 py-3 rounded-lg font-semibold text-white bg-" + green + "-700 cursor-not-allowed"
    : "px-8 py-3 rounded-lg font-semibold text-white bg-" + green + "-600 hover:bg-" + green + "-500 transition-all";

  return (
    <main className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className={"text-4xl font-bold mb-3 bg-gradient-to-r from-" + ${accent} + "-400 to-" + ${accent} + "-600 bg-clip-text text-transparent"}>
          AI Nutrition Planner
        </h1>
        <p className="text-gray-400 text-sm">Create personalized nutrition plans based on your goals and body metrics</p>
      </div>
      <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 mb-6">
      <h2 className="text-lg font-semibold mb-4 text-gray-200">Enter Details</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="md:col-span-2"><label className="block text-sm font-medium mb-1">Personal Details *</label><textarea value={details} onChange={e => setDetails(e.target.value)} placeholder="Age, gender, weight (kg/lbs), height (cm/ft), activity level, health conditions" rows={3} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-green-500" /></div>
      <div><label className="block text-sm font-medium mb-1">Primary Goal</label><select value={goal} onChange={e => setGoal(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-green-500"><option>Weight Loss</option><option>Muscle Gain</option><option>Maintenance</option><option>Athletic Performance</option><option>Health Improvement</option></select></div>
      <div><label className="block text-sm font-medium mb-1">Dietary Restrictions</label><input type="text" value={restrictions} onChange={e => setRestrictions(e.target.value)} placeholder="e.g., Gluten-Free, Dairy-Free, Nut Allergy" className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-green-500" /></div>
    </div>
    </div>
      <div className="flex justify-center mb-6">
        <button
          onClick={handleGenerate}
          disabled={loading}
          className={btnClass}
        >
          {loading ? "Generating..." : "Generate"}
        </button>
      </div>
      {error && (
        <div className="bg-red-900/30 border border-red-700 rounded-lg p-4 text-red-300 text-sm mb-6">
          {error}
        </div>
      )}
      {output && (
        <div className="bg-gray-800/70 border border-gray-700 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-200">Generated Output</h2>
          <pre className="text-gray-300 text-sm whitespace-pre-wrap">{output}</pre>
        </div>
      )}
    </main>
  );
}
export default Page;
