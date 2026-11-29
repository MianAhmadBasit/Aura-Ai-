import React, { useState, useEffect } from "react";
import { 
  ConnectedAccount, Workspace, ScheduledPost, LinkInBio, MediaKit, AuditLog 
} from "./types";
import Dashboard from "./components/Dashboard";
import AISuite from "./components/AISuite";
import Scheduler from "./components/Scheduler";
import CreatorUtilities from "./components/CreatorUtilities";
import DevSecOps from "./components/DevSecOps";
import { 
  BarChart3, Sparkles, Calendar, UserCheck, ShieldCheck, 
  Settings, User, ChevronRight, Menu, X, HelpCircle, Bell
} from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<"dashboard" | "ai-suite" | "scheduler" | "creator" | "security">("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Core Data States
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [activeWorkspace, setActiveWorkspace] = useState<Workspace | null>(null);
  const [accounts, setAccounts] = useState<ConnectedAccount[]>([]);
  const [posts, setPosts] = useState<ScheduledPost[]>([]);
  const [linkInBio, setLinkInBio] = useState<LinkInBio | null>(null);
  const [mediaKit, setMediaKit] = useState<MediaKit | null>(null);
  const [logs, setLogs] = useState<AuditLog[]>([]);

  // Alert Notifications
  const [notifications, setNotifications] = useState<string[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);

  // Fetch initial system states from local full-stack server
  const fetchAllData = async () => {
    try {
      // 1. Workspaces
      const resW = await fetch("/api/workspace");
      if (resW.ok) {
        const dataW = await resW.json();
        setWorkspaces(dataW.workspaces);
        setActiveWorkspace(dataW.activeWorkspace);
      }

      // 2. Connected Accounts
      const resA = await fetch("/api/accounts");
      if (resA.ok) {
        const dataA = await resA.json();
        setAccounts(dataA);
      }

      // 3. Scheduled Posts
      const resP = await fetch("/api/scheduler/posts");
      if (resP.ok) {
        const dataP = await resP.json();
        setPosts(dataP);
      }

      // 4. Link-in-Bio Config
      const resL = await fetch("/api/linkinbio");
      if (resL.ok) {
        const dataL = await resL.json();
        setLinkInBio(dataL);
      }

      // 5. Media Kit
      const resM = await fetch("/api/mediakit");
      if (resM.ok) {
        const dataM = await resM.json();
        setMediaKit(dataM);
      }

      // 6. SecuritySIEM Audit Logs
      const resLogs = await fetch("/api/security/logs");
      if (resLogs.ok) {
        const dataLogs = await resLogs.json();
        setLogs(dataLogs);
      }

    } catch (err) {
      console.error("Could not fetch database data fallback active.", err);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  const addNotification = (msg: string) => {
    setNotifications(prev => [msg, ...prev].slice(0, 5));
  };

  // State action wrappers
  const handleSwitchWorkspace = async (id: string) => {
    try {
      const response = await fetch("/api/workspace/switch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ workspaceId: id })
      });
      if (response.ok) {
        const data = await response.json();
        setActiveWorkspace(data.activeWorkspace);
        addNotification(`Switched active workspace to "${data.activeWorkspace.name}"`);
        fetchAllData(); // Refresh metrics for workspace
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleAccount = async (id: string) => {
    try {
      const response = await fetch("/api/accounts/toggle", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accountId: id })
      });
      if (response.ok) {
        const data = await response.json();
        setAccounts(prev => prev.map(acc => acc.id === id ? data.account : acc));
        addNotification(`Connection toggled for account: ${data.account.handle}`);
        fetchAllData(); // Update audit logs and dashboard values
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddPost = async (newPost: Omit<ScheduledPost, "id">) => {
    try {
      const response = await fetch("/api/scheduler/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newPost)
      });
      if (response.ok) {
        addNotification(`Successfully scheduled new post to campaign list`);
        fetchAllData(); // Refresh the list from the server database
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeletePost = async (id: string) => {
    try {
      const response = await fetch(`/api/scheduler/posts/${id}`, {
        method: "DELETE"
      });
      if (response.ok) {
        addNotification("Scheduled post deleted successfully");
        fetchAllData(); // Refresh logs and lists
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateLinkInBio = async (updatedData: Partial<LinkInBio>) => {
    try {
      const response = await fetch("/api/linkinbio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedData)
      });
      if (response.ok) {
        const data = await response.json();
        setLinkInBio(data.linkInBio);
        addNotification("Link-in-Bio design configurations updated");
        fetchAllData(); // Refresh audit SIEM log list
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateMediaKit = async (updatedData: Partial<MediaKit>) => {
    try {
      const response = await fetch("/api/mediakit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedData)
      });
      if (response.ok) {
        const data = await response.json();
        setMediaKit(data.mediaKit);
        addNotification("Media Kit packages and niche metadata updated");
        fetchAllData(); // Refresh audit SIEM log list
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddLog = async (action: string, status: string, details: string) => {
    // Simply fetch logs after action taken
    fetchAllData();
  };

  const handleSchedulePostDirectly = (platform: string, caption: string) => {
    setActiveTab("scheduler");
    addNotification("Draft captioned copied! Ready to choose a time slot below.");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans relative overflow-hidden" id="app-root-shell">
      {/* Mesh Gradients */}
      <div className="absolute top-[-10%] left-[-5%] w-[400px] h-[400px] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[5%] w-[500px] h-[500px] bg-violet-600/15 rounded-full blur-[150px] pointer-events-none"></div>

      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/5 backdrop-blur-xl border-b border-white/10" id="top-nav-bar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Glowing Brand Logotype */}
            <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-sm font-sans font-bold text-white tracking-tight">Aura <span className="text-indigo-400">AI</span></span>
              <span className="text-[9px] font-mono block text-slate-400 -mt-0.5">SaaS Enterprise Suite v1.1</span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1.5 bg-white/5 p-1 rounded-xl border border-white/10 backdrop-blur-md" id="desktop-tabs-nav">
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                activeTab === "dashboard" ? "bg-indigo-600/30 border border-indigo-500/30 text-white" : "text-slate-400 hover:text-slate-200 border border-transparent"
              }`}
              id="nav-dashboard"
            >
              <BarChart3 className="w-4 h-4" />
              <span>Dashboard</span>
            </button>

            <button
              onClick={() => setActiveTab("ai-suite")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                activeTab === "ai-suite" ? "bg-indigo-600/30 border border-indigo-500/30 text-white" : "text-slate-400 hover:text-slate-200 border border-transparent"
              }`}
              id="nav-ai"
            >
              <Sparkles className="w-4 h-4" />
              <span>AI Content Suite</span>
            </button>

            <button
              onClick={() => setActiveTab("scheduler")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                activeTab === "scheduler" ? "bg-indigo-600/30 border border-indigo-500/30 text-white" : "text-slate-400 hover:text-slate-200 border border-transparent"
              }`}
              id="nav-scheduler"
            >
              <Calendar className="w-4 h-4" />
              <span>Scheduler</span>
            </button>

            <button
              onClick={() => setActiveTab("creator")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                activeTab === "creator" ? "bg-indigo-600/30 border border-indigo-500/30 text-white" : "text-slate-400 hover:text-slate-200 border border-transparent"
              }`}
              id="nav-creator"
            >
              <UserCheck className="w-4 h-4" />
              <span>Creator Tools</span>
            </button>

            <button
              onClick={() => setActiveTab("security")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                activeTab === "security" ? "bg-indigo-600/30 border border-indigo-500/30 text-white" : "text-slate-400 hover:text-slate-200 border border-transparent"
              }`}
              id="nav-security"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Security & DevOps</span>
            </button>
          </nav>

          {/* Alerts & Profile Controls */}
          <div className="flex items-center gap-3">
            {/* Notification bell */}
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 rounded-lg transition relative cursor-pointer"
                id="btn-bell"
              >
                <Bell className="w-4 h-4" />
                {notifications.length > 0 && (
                  <span className="w-2 h-2 rounded-full bg-indigo-500 absolute top-1 right-1 animate-pulse" />
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2.5 w-64 bg-slate-950 border border-slate-800 rounded-xl p-3 shadow-2xl z-50 text-xs font-mono space-y-2">
                  <div className="flex justify-between items-center border-b border-slate-900 pb-2">
                    <span className="font-bold text-slate-300">SYSTEM NOTIFICATIONS</span>
                    <button onClick={() => setNotifications([])} className="text-[10px] text-slate-500 hover:text-slate-300">Clear</button>
                  </div>
                  {notifications.length > 0 ? (
                    notifications.map((n, idx) => (
                      <div key={idx} className="p-2 bg-slate-900/60 rounded border border-slate-900/80 text-slate-300 leading-normal">
                        {n}
                      </div>
                    ))
                  ) : (
                    <div className="text-center p-3 text-slate-500">No active alerts.</div>
                  )}
                </div>
              )}
            </div>

            {/* Profile display badge */}
            <div className="hidden sm:flex items-center gap-2 bg-white/5 border border-white/10 backdrop-blur-md px-3 py-1.5 rounded-xl text-xs font-medium">
              <div className="w-5 h-5 bg-indigo-500/20 text-indigo-300 rounded-full flex items-center justify-center font-bold">
                AB
              </div>
              <span className="text-slate-300">Ahmad Basit</span>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 bg-white/5 border border-white/10 text-slate-300 rounded-lg cursor-pointer backdrop-blur-md"
              id="btn-mobile-menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-30 bg-slate-950/40 backdrop-blur-2xl pt-20 px-4 space-y-3 border-r border-white/10" id="mobile-menu-drawer">
          {[
            { id: "dashboard", label: "Dashboard", icon: <BarChart3 className="w-4 h-4" /> },
            { id: "ai-suite", label: "AI Content Suite", icon: <Sparkles className="w-4 h-4" /> },
            { id: "scheduler", label: "Scheduler", icon: <Calendar className="w-4 h-4" /> },
            { id: "creator", label: "Creator Tools", icon: <UserCheck className="w-4 h-4" /> },
            { id: "security", label: "Security & DevOps", icon: <ShieldCheck className="w-4 h-4" /> }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as any);
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-3 p-4 rounded-xl text-xs font-semibold transition ${
                activeTab === tab.id ? "bg-indigo-600/30 border border-indigo-500/30 text-white" : "bg-white/5 border border-white/5 text-slate-400"
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8" id="main-content-view">
        {activeTab === "dashboard" && (
          <Dashboard 
            accounts={accounts}
            activeWorkspace={activeWorkspace}
            workspaces={workspaces}
            onSwitchWorkspace={handleSwitchWorkspace}
            onToggleAccount={handleToggleAccount}
            onAddLog={handleAddLog}
          />
        )}

        {activeTab === "ai-suite" && (
          <AISuite 
            onAddLog={handleAddLog}
            onSchedulePostDirectly={handleSchedulePostDirectly}
          />
        )}

        {activeTab === "scheduler" && (
          <Scheduler 
            posts={posts}
            onAddPost={handleAddPost}
            onDeletePost={handleDeletePost}
            onAddLog={handleAddLog}
          />
        )}

        {activeTab === "creator" && linkInBio && mediaKit && (
          <CreatorUtilities 
            linkInBio={linkInBio}
            mediaKit={mediaKit}
            onUpdateLinkInBio={handleUpdateLinkInBio}
            onUpdateMediaKit={handleUpdateMediaKit}
            onAddLog={handleAddLog}
          />
        )}

        {activeTab === "security" && (
          <DevSecOps 
            logs={logs}
            onAddLog={handleAddLog}
            onRefreshLogs={fetchAllData}
          />
        )}
      </main>

      {/* Minimal Craft Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6" id="app-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-slate-500">
          <div>
            <span>Social Media Growth Platform • Ahmad Basit</span>
          </div>
          <div className="flex gap-4">
            <span className="text-indigo-400 font-semibold">TLS 1.3 Encryption Active</span>
            <span>GCP Cloud Run (Multi-Region)</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

