import React, { useState, useEffect } from "react";
import { ConnectedAccount, Workspace } from "../types";
import { 
  TrendingUp, TrendingDown, Users, Globe, ShieldAlert, Zap, 
  RefreshCw, CheckCircle, Smartphone, Sliders, Eye, Share2, Award
} from "lucide-react";

interface DashboardProps {
  accounts: ConnectedAccount[];
  activeWorkspace: Workspace | null;
  workspaces: Workspace[];
  onSwitchWorkspace: (id: string) => void;
  onToggleAccount: (id: string) => void;
  onAddLog: (action: string, status: string, details: string) => void;
}

export default function Dashboard({
  accounts,
  activeWorkspace,
  workspaces,
  onSwitchWorkspace,
  onToggleAccount,
  onAddLog
}: DashboardProps) {
  const [loading, setLoading] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<"ALL" | "USA" | "UK" | "PK">("ALL");

  // Filter metrics based on countries (USA, UK, Pakistan)
  const countryMultipliers = {
    ALL: { reach: 1, followers: 1, engagement: 1 },
    USA: { reach: 0.42, followers: 0.45, engagement: 1.05 },
    UK: { reach: 0.22, followers: 0.23, engagement: 0.98 },
    PK: { reach: 0.18, followers: 0.16, engagement: 1.12 }
  };

  const mult = countryMultipliers[selectedCountry];

  const totalFollowers = Math.round(accounts.reduce((sum, acc) => sum + (acc.status === "Connected" ? acc.followers : 0), 0) * mult.followers);
  const avgGrowth = accounts.reduce((sum, acc) => sum + (acc.status === "Connected" ? acc.growth : 0), 0) / (accounts.filter(a => a.status === "Connected").length || 1);
  const totalReach = Math.round(77950 * mult.reach);
  const avgHealth = Math.round(accounts.reduce((sum, acc) => sum + (acc.status === "Connected" ? acc.healthScore : 0), 0) / (accounts.filter(a => a.status === "Connected").length || 1));

  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onAddLog("Refresh Metrics", "Success", `Refreshed social media analytics for country scope: ${selectedCountry}.`);
    }, 800);
  };

  return (
    <div className="space-y-8" id="dashboard-container">
      {/* Workspace & Localized Filter Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 glass-panel p-6 rounded-3xl" id="header-bar">
        <div>
          <span className="text-xs text-indigo-400 font-mono tracking-widest uppercase">Active Scope</span>
          <div className="flex items-center gap-3 mt-1">
            <h1 className="text-2xl font-sans font-semibold tracking-tight text-white">
              {activeWorkspace?.name || "Personal Workspace"}
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              {activeWorkspace?.role || "Creator"}
            </span>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            Ethical Growth Management Console • Localized targeting active
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto" id="dashboard-filters">
          {/* Workspace Switcher */}
          <div className="flex items-center bg-white/5 px-3 py-1.5 rounded-lg border border-white/10 backdrop-blur-md">
            <Sliders className="w-4 h-4 text-slate-400 mr-2" />
            <select
              value={activeWorkspace?.id || ""}
              onChange={(e) => onSwitchWorkspace(e.target.value)}
              className="bg-transparent text-slate-200 text-xs font-medium focus:outline-none cursor-pointer pr-4"
              id="workspace-selector"
            >
              {workspaces.map((w) => (
                <option key={w.id} value={w.id} className="bg-slate-950 text-slate-300">
                  {w.name}
                </option>
              ))}
            </select>
          </div>

          {/* Localized Filter */}
          <div className="flex bg-white/5 p-1 rounded-lg border border-white/10 backdrop-blur-md">
            {(["ALL", "USA", "UK", "PK"] as const).map((country) => (
              <button
                key={country}
                onClick={() => {
                  setSelectedCountry(country);
                  onAddLog("Filter Country Scope", "Success", `Switched metric audience scope to: ${country}`);
                }}
                className={`px-3 py-1 rounded-md text-xs font-mono transition-all ${
                  selectedCountry === country
                    ? "bg-indigo-600/40 border border-indigo-500/30 text-white font-semibold"
                    : "text-slate-400 hover:text-slate-200"
                }`}
                id={`btn-country-${country}`}
              >
                {country === "PK" ? "PAK" : country}
              </button>
            ))}
          </div>

          {/* Refresh Action */}
          <button
            onClick={handleRefresh}
            disabled={loading}
            className="p-2 glass-button-secondary rounded-lg transition"
            id="btn-refresh-dashboard"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin text-indigo-400" : ""}`} />
          </button>
        </div>
      </div>

      {/* Main Stats Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5" id="stats-bento-grid">
        {/* Metric 1 */}
        <div className="glass-panel glass-panel-hover p-6 rounded-3xl transition-all group" id="card-followers">
          <div className="flex justify-between items-start">
            <span className="text-sm font-sans font-medium text-slate-400">Total Reach Audience</span>
            <span className="p-2 rounded-lg bg-indigo-500/15 text-indigo-300 group-hover:bg-indigo-500 group-hover:text-slate-950 transition-all">
              <Users className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-4">
            <h3 className="text-3xl font-sans font-bold tracking-tight text-white">
              {totalFollowers.toLocaleString()}
            </h3>
            <div className="flex items-center gap-1.5 mt-2 text-emerald-400 text-xs font-mono">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+{avgGrowth.toFixed(1)}% growth MoM</span>
            </div>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="glass-panel glass-panel-hover p-6 rounded-3xl transition-all group" id="card-reach">
          <div className="flex justify-between items-start">
            <span className="text-sm font-sans font-medium text-slate-400">Global Impressions</span>
            <span className="p-2 rounded-lg bg-pink-500/15 text-pink-300 group-hover:bg-pink-500 group-hover:text-slate-950 transition-all">
              <Globe className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-4">
            <h3 className="text-3xl font-sans font-bold tracking-tight text-white">
              {totalReach.toLocaleString()}
            </h3>
            <div className="flex items-center gap-1.5 mt-2 text-emerald-400 text-xs font-mono">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+18.3% vs last week</span>
            </div>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="glass-panel glass-panel-hover p-6 rounded-3xl transition-all group" id="card-engagement">
          <div className="flex justify-between items-start">
            <span className="text-sm font-sans font-medium text-slate-400">Avg Engagement Rate</span>
            <span className="p-2 rounded-lg bg-amber-500/15 text-amber-300 group-hover:bg-amber-500 group-hover:text-slate-950 transition-all">
              <TrendingUp className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-4">
            <h3 className="text-3xl font-sans font-bold tracking-tight text-white">
              {(6.4 * mult.engagement).toFixed(1)}%
            </h3>
            <div className="flex items-center gap-1.5 mt-2 text-slate-400 text-xs font-mono">
              <span>Industry Benchmark: 3.2%</span>
            </div>
          </div>
        </div>

        {/* Metric 4 */}
        <div className="glass-panel glass-panel-hover p-6 rounded-3xl transition-all group" id="card-health">
          <div className="flex justify-between items-start">
            <span className="text-sm font-sans font-medium text-slate-400">Account Health Score</span>
            <span className="p-2 rounded-lg bg-teal-500/15 text-teal-300 group-hover:bg-teal-500 group-hover:text-slate-950 transition-all">
              <ShieldAlert className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-4">
            <h3 className="text-3xl font-sans font-bold tracking-tight text-white">
              {avgHealth}/100
            </h3>
            <div className="flex items-center gap-1.5 mt-2 text-teal-400 text-xs font-mono">
              <CheckCircle className="w-3.5 h-3.5" />
              <span>Safe • Excellent standing</span>
            </div>
          </div>
        </div>
      </div>

      {/* Social Accounts & Performance Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="dashboard-details-grid">
        {/* Connected Channels Manager */}
        <div className="glass-panel lg:col-span-2 p-6 rounded-3xl space-y-6" id="channels-manager">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-lg font-sans font-semibold text-white">Ethical Social Pipelines</h2>
              <p className="text-xs text-slate-400">Toggle API channels securely. No scraped data or dark patterns.</p>
            </div>
            <span className="px-2.5 py-1 rounded-full text-[10px] font-mono bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 uppercase tracking-wider">
              OWASP v4 Secure
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="accounts-toggles-grid">
            {accounts.map((acc) => (
              <div 
                key={acc.id} 
                className={`p-4 rounded-xl border transition-all flex items-center justify-between ${
                  acc.status === "Connected" 
                    ? "bg-white/10 border-indigo-500/30 shadow-md" 
                    : "bg-black/25 border-white/5 opacity-50"
                }`}
                id={`channel-card-${acc.platform}`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-lg shadow-inner">
                    {acc.avatar}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-semibold text-white capitalize">{acc.platform}</span>
                      <span className={`w-1.5 h-1.5 rounded-full ${acc.status === "Connected" ? "bg-emerald-400 animate-pulse" : "bg-rose-400"}`} />
                    </div>
                    <p className="text-xs font-mono text-slate-400 mt-0.5">{acc.handle}</p>
                  </div>
                </div>

                <div className="text-right flex flex-col items-end gap-1.5">
                  <span className="text-xs font-mono font-medium text-slate-300">
                    {acc.status === "Connected" ? `${(acc.followers * mult.followers).toLocaleString()} followers` : "Inactive"}
                  </span>
                  <button 
                    onClick={() => onToggleAccount(acc.id)}
                    className={`px-2.5 py-1 rounded text-[10px] font-mono font-bold uppercase transition ${
                      acc.status === "Connected" 
                        ? "bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20" 
                        : "glass-button-primary text-white"
                    }`}
                    id={`btn-toggle-${acc.id}`}
                  >
                    {acc.status === "Connected" ? "Disconnect" : "Connect"}
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="glass-card-inner p-4 rounded-xl flex items-center justify-between gap-4 text-xs text-slate-400 font-mono">
            <div className="flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-slate-400" />
              <span>Registered Client ID: OAuth 2.1 Secured</span>
            </div>
            <span>Status: TLS 1.3 Active</span>
          </div>
        </div>

        {/* Localized Audience Demographic Spans */}
        <div className="glass-panel p-6 rounded-3xl space-y-6" id="demographic-breakdown">
          <div>
            <h2 className="text-lg font-sans font-semibold text-white">Target Regions Overview</h2>
            <p className="text-xs text-slate-400">Current active campaign audience segments</p>
          </div>

          <div className="space-y-4" id="demographics-progress">
            <div>
              <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                <span>United States (USA)</span>
                <span>42%</span>
              </div>
              <div className="w-full bg-black/30 h-2 rounded-full overflow-hidden border border-white/5">
                <div className="bg-indigo-500 h-full rounded-full transition-all duration-500" style={{ width: "42%" }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                <span>United Kingdom (UK)</span>
                <span>22%</span>
              </div>
              <div className="w-full bg-black/30 h-2 rounded-full overflow-hidden border border-white/5">
                <div className="bg-pink-500 h-full rounded-full transition-all duration-500" style={{ width: "22%" }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                <span>Pakistan (PK)</span>
                <span>18%</span>
              </div>
              <div className="w-full bg-black/30 h-2 rounded-full overflow-hidden border border-white/5">
                <div className="bg-emerald-500 h-full rounded-full transition-all duration-500" style={{ width: "18%" }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                <span>Other Jurisdictions</span>
                <span>18%</span>
              </div>
              <div className="w-full bg-black/30 h-2 rounded-full overflow-hidden border border-white/5">
                <div className="bg-slate-700 h-full rounded-full transition-all duration-500" style={{ width: "18%" }} />
              </div>
            </div>
          </div>

          <div className="bg-indigo-600/15 p-4 rounded-xl border border-indigo-500/25 text-xs text-slate-300 leading-relaxed">
            <div className="flex items-center gap-1.5 text-indigo-300 font-semibold mb-1">
              <Award className="w-4 h-4 text-indigo-400" />
              <span>Optimization Advice</span>
            </div>
            Pakistan traffic engages best with practical tutorials. Schedule PK posts for evening GMT+5 windows.
          </div>
        </div>
      </div>
    </div>
  );
}
