import React, { useState } from "react";
import { CaptionOption, HashtagStrategy, GrowthPlan } from "../types";
import { 
  Sparkles, Hash, Send, Copy, Calendar, ShieldAlert, Check,
  AlertCircle, ChevronRight, Globe, TrendingUp, Info, HelpCircle
} from "lucide-react";

interface AISuiteProps {
  onAddLog: (action: string, status: string, details: string) => void;
  onSchedulePostDirectly: (platform: string, caption: string) => void;
}

export default function AISuite({ onAddLog, onSchedulePostDirectly }: AISuiteProps) {
  const [activeTab, setActiveTab] = useState<"captions" | "hashtags" | "growth">("captions");
  const [loading, setLoading] = useState(false);
  const [copiedText, setCopiedText] = useState<string | null>(null);

  // Captions States
  const [captionTopic, setCaptionTopic] = useState("");
  const [captionTone, setCaptionTone] = useState("Viral & Engaging");
  const [captionPlatform, setCaptionPlatform] = useState("Instagram Reel");
  const [captionResults, setCaptionResults] = useState<CaptionOption[]>([]);

  // Hashtags States
  const [hashtagKeyword, setHashtagKeyword] = useState("");
  const [hashtagPlatform, setHashtagPlatform] = useState("Instagram");
  const [hashtagResults, setHashtagResults] = useState<HashtagStrategy | null>(null);

  // Growth Roadmap States
  const [growthPlatform, setGrowthPlatform] = useState("Instagram");
  const [currentAudience, setCurrentAudience] = useState("");
  const [growthGoal, setGrowthGoal] = useState("");
  const [growthResults, setGrowthResults] = useState<GrowthPlan | null>(null);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    onAddLog("Copy AI Content", "Success", "Content copied to user clipboard safely.");
    setTimeout(() => setCopiedText(null), 2000);
  };

  const handleGenerateCaptions = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!captionTopic.trim()) return;

    setLoading(true);
    try {
      const response = await fetch("/api/ai/generate-caption", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: captionTopic,
          tone: captionTone,
          platform: captionPlatform
        })
      });
      const data = await response.json();
      setCaptionResults(data.options || []);
      onAddLog("AI Caption Generation", "Success", `Generated ${data.options?.length || 3} captions for "${captionTopic.slice(0, 15)}...".`);
    } catch (error) {
      console.error(error);
      onAddLog("AI Caption Generation", "Failed", "Could not reach caption engine API.");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateHashtags = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!hashtagKeyword.trim()) return;

    setLoading(true);
    try {
      const response = await fetch("/api/ai/generate-hashtags", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          keyword: hashtagKeyword,
          platform: hashtagPlatform
        })
      });
      const data = await response.json();
      setHashtagResults(data);
      onAddLog("AI Hashtag Generation", "Success", `Architected hashtags for: "${hashtagKeyword}".`);
    } catch (error) {
      console.error(error);
      onAddLog("AI Hashtag Generation", "Failed", "Could not reach hashtag engine API.");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateGrowth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!growthGoal.trim()) return;

    setLoading(true);
    try {
      const response = await fetch("/api/ai/growth-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          platform: growthPlatform,
          currentAudience,
          mainGoal: growthGoal
        })
      });
      const data = await response.json();
      setGrowthResults(data);
      onAddLog("AI Growth Roadmap Audit", "Success", `Generated algorithmic growth plan for ${growthPlatform}.`);
    } catch (error) {
      console.error(error);
      onAddLog("AI Growth Roadmap Audit", "Failed", "Could not reach growth strategic engine API.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6" id="ai-suite-container">
      {/* Tab Selectors */}
      <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 backdrop-blur-md" id="ai-suite-tabs">
        <button
          onClick={() => setActiveTab("captions")}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-xs font-mono tracking-wider uppercase transition-all ${
            activeTab === "captions"
              ? "bg-indigo-600/30 border border-indigo-500/30 text-white font-semibold"
              : "text-slate-400 hover:text-slate-200"
          }`}
          id="tab-captions"
        >
          <Sparkles className="w-4 h-4" />
          <span>Caption Optimizer</span>
        </button>

        <button
          onClick={() => setActiveTab("hashtags")}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-xs font-mono tracking-wider uppercase transition-all ${
            activeTab === "hashtags"
              ? "bg-indigo-600/30 border border-indigo-500/30 text-white font-semibold"
              : "text-slate-400 hover:text-slate-200"
          }`}
          id="tab-hashtags"
        >
          <Hash className="w-4 h-4" />
          <span>Hashtag Architect</span>
        </button>

        <button
          onClick={() => setActiveTab("growth")}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-xs font-mono tracking-wider uppercase transition-all ${
            activeTab === "growth"
              ? "bg-indigo-600/30 border border-indigo-500/30 text-white font-semibold"
              : "text-slate-400 hover:text-slate-200"
          }`}
          id="tab-growth"
        >
          <TrendingUp className="w-4 h-4" />
          <span>Growth Auditor</span>
        </button>
      </div>

      {/* --- CAPTION OPTIMIZER --- */}
      {activeTab === "captions" && (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6" id="captions-tab-view">
          {/* Controls Form */}
          <div className="lg:col-span-2 glass-panel p-6 rounded-3xl space-y-4">
            <div>
              <h2 className="text-lg font-sans font-semibold text-white">AI Caption Optimizer</h2>
              <p className="text-xs text-slate-400">Generate ethical, psychological hooks via Gemini 3.5-flash.</p>
            </div>

            <form onSubmit={handleGenerateCaptions} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Platform Target</label>
                <div className="grid grid-cols-2 gap-2">
                  {["Instagram Reel", "TikTok", "LinkedIn Post", "Twitter Thread"].map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setCaptionPlatform(p)}
                      className={`py-2 px-3 rounded-lg text-xs border text-left transition ${
                        captionPlatform === p
                          ? "bg-indigo-500/10 border-indigo-500/40 text-indigo-300 font-semibold"
                          : "bg-white/5 border border-white/10 text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Tone of Voice</label>
                <select
                  value={captionTone}
                  onChange={(e) => setCaptionTone(e.target.value)}
                  className="w-full glass-input p-3 rounded-xl text-xs focus:border-indigo-500"
                >
                  <option value="Viral & High-Hook" className="bg-slate-950 text-slate-300">Viral & High-Hook (Best for short video)</option>
                  <option value="Thoughtful & Storytelling" className="bg-slate-950 text-slate-300">Thoughtful & Storytelling (LinkedIn style)</option>
                  <option value="Educational & Bulleted" className="bg-slate-950 text-slate-300">Educational & Bulleted (Guides)</option>
                  <option value="Professional & Direct" className="bg-slate-950 text-slate-300">Professional & Direct (SaaS/Client updates)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Topic or Prompt</label>
                <textarea
                  value={captionTopic}
                  onChange={(e) => setCaptionTopic(e.target.value)}
                  placeholder="e.g. 5 steps to organic Instagram growth without running paid ads..."
                  rows={4}
                  className="w-full glass-input p-3 rounded-xl text-xs placeholder-slate-550 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading || !captionTopic.trim()}
                className="w-full glass-button-primary disabled:opacity-50 py-3 rounded-xl text-xs font-mono tracking-wider font-bold transition flex items-center justify-center gap-2 cursor-pointer"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    <span>Analyzing Hooks...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Generate Creative Captions</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Results Display */}
          <div className="lg:col-span-3 space-y-4 flex flex-col justify-between">
            {captionResults.length > 0 ? (
              <div className="space-y-4 overflow-y-auto max-h-[500px] pr-2">
                {captionResults.map((opt) => (
                  <div key={opt.id} className="glass-panel glass-panel-hover p-5 rounded-3xl space-y-3 relative group">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-mono bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded border border-indigo-500/10">
                        Option #{opt.id}
                      </span>
                      <div className="flex items-center gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => handleCopy(opt.caption)}
                          className="p-1.5 hover:bg-white/5 text-slate-300 rounded transition"
                          title="Copy Caption"
                        >
                          {copiedText === opt.caption ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                        <button
                          onClick={() => {
                            onSchedulePostDirectly(captionPlatform.toLowerCase().includes("insta") ? "instagram" : "linkedin", opt.caption);
                            onAddLog("Direct Scheduler", "Success", "Transferred caption to scheduling engine draft.");
                          }}
                          className="p-1.5 hover:bg-white/5 text-slate-300 rounded transition flex items-center gap-1 text-[10px] font-mono"
                          title="Draft Post"
                        >
                          <Calendar className="w-3.5 h-3.5" />
                          <span>Draft</span>
                        </button>
                      </div>
                    </div>

                    <p className="text-xs text-slate-200 whitespace-pre-line leading-relaxed glass-card-inner p-4 rounded-xl">
                      {opt.caption}
                    </p>

                    {opt.explanation && (
                      <div className="flex items-start gap-2 text-[10px] text-slate-400 font-sans mt-2">
                        <Info className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                        <span>{opt.explanation}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 border-dashed p-12 text-center flex flex-col items-center justify-center flex-1 h-full min-h-[300px]">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-600 mb-4">
                  <Sparkles className="w-5 h-5 text-slate-400" />
                </div>
                <h3 className="text-sm font-sans font-medium text-slate-300">Awaiting Generation Scopes</h3>
                <p className="text-xs text-slate-500 mt-1 max-w-sm">Provide your social topic or campaign keywords on the left panel to generate premium visual hooks instantly.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* --- HASHTAG ARCHITECT --- */}
      {activeTab === "hashtags" && (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6" id="hashtags-tab-view">
          {/* Controls Form */}
          <div className="lg:col-span-2 glass-panel p-6 rounded-3xl space-y-4">
            <div>
              <h2 className="text-lg font-sans font-semibold text-white">Hashtag Architect</h2>
              <p className="text-xs text-slate-400">Target niche and global indexed hashtags ethically.</p>
            </div>

            <form onSubmit={handleGenerateHashtags} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Platform Selection</label>
                <select
                  value={hashtagPlatform}
                  onChange={(e) => setHashtagPlatform(e.target.value)}
                  className="w-full glass-input p-3 rounded-xl text-xs focus:border-indigo-500"
                >
                  <option value="Instagram" className="bg-slate-950 text-slate-300">Instagram</option>
                  <option value="TikTok" className="bg-slate-950 text-slate-300">TikTok</option>
                  <option value="Twitter/X" className="bg-slate-950 text-slate-300">Twitter/X</option>
                  <option value="LinkedIn" className="bg-slate-950 text-slate-300">LinkedIn</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Keyword or Niche</label>
                <input
                  type="text"
                  value={hashtagKeyword}
                  onChange={(e) => setHashtagKeyword(e.target.value)}
                  placeholder="e.g. content marketing, pakistani saas, startup agency"
                  className="w-full glass-input p-3 rounded-xl text-xs placeholder-slate-500"
                />
              </div>

              <button
                type="submit"
                disabled={loading || !hashtagKeyword.trim()}
                className="w-full glass-button-primary disabled:opacity-50 py-3 rounded-xl text-xs font-mono tracking-wider font-bold transition flex items-center justify-center gap-2 cursor-pointer"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    <span>Analyzing Volume...</span>
                  </>
                ) : (
                  <>
                    <Hash className="w-4 h-4" />
                    <span>Search Index Data</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Results Display */}
          <div className="lg:col-span-3 space-y-4">
            {hashtagResults ? (
              <div className="glass-panel p-6 rounded-3xl space-y-6">
                <div>
                  <h3 className="text-md font-semibold text-white">Hashtag Blueprint: #{hashtagResults.keyword}</h3>
                  <p className="text-xs text-indigo-400 font-mono mt-0.5">Optimized for PK, UK & USA audiences</p>
                </div>

                {/* Tiers Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4" id="hashtag-tiers-grid">
                  {/* Tier 1 */}
                  <div className="glass-card-inner p-4 rounded-xl">
                    <span className="text-[10px] font-mono text-indigo-400 block mb-2 uppercase font-semibold">Tier 1: Core Niche</span>
                    <div className="flex flex-wrap gap-1.5">
                      {hashtagResults.niche.map((t, idx) => (
                        <span 
                          key={idx} 
                          onClick={() => handleCopy(t)}
                          className="text-[10px] font-mono bg-white/5 hover:bg-white/10 border border-white/5 text-slate-300 px-2 py-0.5 rounded cursor-pointer flex items-center gap-1 transition"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Tier 2 */}
                  <div className="glass-card-inner p-4 rounded-xl">
                    <span className="text-[10px] font-mono text-pink-400 block mb-2 uppercase font-semibold">Tier 2: Trending</span>
                    <div className="flex flex-wrap gap-1.5">
                      {hashtagResults.trending.map((t, idx) => (
                        <span 
                          key={idx} 
                          onClick={() => handleCopy(t)}
                          className="text-[10px] font-mono bg-white/5 hover:bg-white/10 border border-white/5 text-slate-300 px-2 py-0.5 rounded cursor-pointer flex items-center gap-1 transition"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Tier 3 */}
                  <div className="glass-card-inner p-4 rounded-xl">
                    <span className="text-[10px] font-mono text-amber-400 block mb-2 uppercase font-semibold">Tier 3: Broad</span>
                    <div className="flex flex-wrap gap-1.5">
                      {hashtagResults.broad.map((t, idx) => (
                        <span 
                          key={idx} 
                          onClick={() => handleCopy(t)}
                          className="text-[10px] font-mono bg-white/5 hover:bg-white/10 border border-white/5 text-slate-300 px-2 py-0.5 rounded cursor-pointer flex items-center gap-1 transition"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Strategy sentence */}
                <div className="p-4 glass-card-inner rounded-xl flex items-start gap-3">
                  <Info className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-semibold text-slate-200">Algorithmic Distribution Tip</h4>
                    <p className="text-[11px] text-slate-400 leading-relaxed mt-1">{hashtagResults.strategyGuide}</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleCopy([...hashtagResults.niche, ...hashtagResults.trending, ...hashtagResults.broad].join(" "))}
                    className="flex-1 glass-button-secondary py-2.5 rounded-lg text-xs font-mono transition flex items-center justify-center gap-2"
                  >
                    <Copy className="w-4 h-4" />
                    <span>Copy All Tags</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 border-dashed p-12 text-center flex flex-col items-center justify-center min-h-[300px]">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-600 mb-4">
                  <Hash className="w-5 h-5 text-slate-400" />
                </div>
                <h3 className="text-sm font-sans font-medium text-slate-300">Awaiting Niche Exploration</h3>
                <p className="text-xs text-slate-500 mt-1 max-w-sm font-sans">Find optimized tag densities for your target channels instantly.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* --- GROWTH AUDITOR --- */}
      {activeTab === "growth" && (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6" id="growth-tab-view">
          {/* Controls Form */}
          <div className="lg:col-span-2 glass-panel p-6 rounded-3xl space-y-4">
            <div>
              <h2 className="text-lg font-sans font-semibold text-white">Growth Strategic Auditor</h2>
              <p className="text-xs text-slate-400">Perform an algorithmic audit with localized optimization suggestions.</p>
            </div>

            <form onSubmit={handleGenerateGrowth} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Platform</label>
                <select
                  value={growthPlatform}
                  onChange={(e) => setGrowthPlatform(e.target.value)}
                  className="w-full glass-input p-3 rounded-xl text-xs focus:border-indigo-500"
                >
                  <option value="Instagram" className="bg-slate-950 text-slate-300">Instagram</option>
                  <option value="TikTok" className="bg-slate-950 text-slate-300">TikTok</option>
                  <option value="LinkedIn" className="bg-slate-950 text-slate-300">LinkedIn</option>
                  <option value="Twitter/X" className="bg-slate-950 text-slate-300">Twitter/X</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Current Followers</label>
                <input
                  type="text"
                  value={currentAudience}
                  onChange={(e) => setCurrentAudience(e.target.value)}
                  placeholder="e.g. 15,000"
                  className="w-full glass-input p-3 rounded-xl text-xs placeholder-slate-500"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Main Growth Goal</label>
                <input
                  type="text"
                  value={growthGoal}
                  onChange={(e) => setGrowthGoal(e.target.value)}
                  placeholder="e.g. Grow B2B leads by 20% in USA/UK"
                  className="w-full glass-input p-3 rounded-xl text-xs placeholder-slate-500"
                />
              </div>

              <button
                type="submit"
                disabled={loading || !growthGoal.trim()}
                className="w-full glass-button-primary disabled:opacity-50 py-3 rounded-xl text-xs font-mono tracking-wider font-bold transition flex items-center justify-center gap-2 cursor-pointer"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    <span>Analyzing Analytics...</span>
                  </>
                ) : (
                  <>
                    <TrendingUp className="w-4 h-4" />
                    <span>Run Strategic Audit</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Results Display */}
          <div className="lg:col-span-3 space-y-4">
            {growthResults ? (
              <div className="glass-panel p-6 rounded-3xl space-y-6">
                <div className="flex justify-between items-center glass-card-inner p-4 rounded-xl">
                  <div>
                    <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider">Account Standing</h3>
                    <span className="text-lg font-sans font-bold text-white block mt-0.5">{growthResults.accountHealth}</span>
                  </div>
                  <div className="text-right">
                    <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider">Strategic Score</h3>
                    <span className="text-xl font-mono font-bold text-indigo-400 block mt-0.5">{growthResults.score}/100</span>
                  </div>
                </div>

                {/* Regional differences */}
                <div className="space-y-2">
                  <h4 className="text-xs font-mono text-indigo-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5" />
                    <span>Geographical / Regional Nuances</span>
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed glass-card-inner p-4 rounded-xl font-sans">
                    {growthResults.regionalNuance}
                  </p>
                </div>

                {/* Strategic Checklist */}
                <div className="space-y-3">
                  <h4 className="text-xs font-mono text-pink-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Strategic Action items</span>
                  </h4>
                  <div className="space-y-2">
                    {growthResults.strategicChecklist.map((item, idx) => (
                      <div key={idx} className="glass-card-inner p-3 rounded-xl flex items-start justify-between gap-3 text-xs">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full shrink-0" />
                            <span className="font-semibold text-slate-200">{item.task}</span>
                          </div>
                          <p className="text-[10px] text-slate-400 mt-1 pl-3.5 leading-normal">{item.impact}</p>
                        </div>
                        <span className={`px-2 py-0.5 rounded text-[9px] font-mono uppercase shrink-0 ${
                          item.importance === "High" ? "bg-rose-500/10 text-rose-400 border border-rose-500/15" : "bg-indigo-500/10 text-indigo-300 border border-indigo-500/15"
                        }`}>
                          {item.importance}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick wins */}
                <div className="space-y-3">
                  <h4 className="text-xs font-mono text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5" />
                    <span>Instant Actionable Wins</span>
                  </h4>
                  <ul className="space-y-1.5 pl-1">
                    {growthResults.quickWins.map((win, idx) => (
                      <li key={idx} className="text-xs text-slate-300 flex items-start gap-2">
                        <ChevronRight className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                        <span>{win}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 border-dashed p-12 text-center flex flex-col items-center justify-center min-h-[300px]">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-600 mb-4">
                  <TrendingUp className="w-5 h-5 text-slate-400" />
                </div>
                <h3 className="text-sm font-sans font-medium text-slate-300">Awaiting Growth Parameters</h3>
                <p className="text-xs text-slate-500 mt-1 max-w-sm font-sans">Submit your follower count and main organic objectives on the left side to get a complete strategic audit report.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
