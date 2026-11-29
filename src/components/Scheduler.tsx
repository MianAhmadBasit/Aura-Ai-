import React, { useState } from "react";
import { ScheduledPost } from "../types";
import { 
  Calendar as CalendarIcon, Clock, Trash2, Plus, Globe, 
  CheckCircle, FileText, Send, Image as ImageIcon, AlertCircle
} from "lucide-react";

interface SchedulerProps {
  posts: ScheduledPost[];
  onAddPost: (post: Omit<ScheduledPost, "id">) => void;
  onDeletePost: (id: string) => void;
  onAddLog: (action: string, status: string, details: string) => void;
}

export default function Scheduler({ posts, onAddPost, onDeletePost, onAddLog }: SchedulerProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  
  // Form states
  const [platform, setPlatform] = useState("instagram");
  const [caption, setCaption] = useState("");
  const [mediaUrl, setMediaUrl] = useState("");
  const [scheduledTime, setScheduledTime] = useState("");
  const [status, setStatus] = useState("scheduled");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!caption.trim() || !scheduledTime) return;

    onAddPost({
      platform,
      caption,
      mediaUrl: mediaUrl || "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=800&q=80",
      scheduledTime: new Date(scheduledTime).toISOString(),
      status
    });

    // Reset Form
    setCaption("");
    setMediaUrl("");
    setScheduledTime("");
    setShowAddForm(false);
  };

  // Group scheduled posts by status
  const scheduledQueue = posts.filter(p => p.status === "scheduled");
  const draftQueue = posts.filter(p => p.status === "draft");

  return (
    <div className="space-y-6" id="scheduler-container">
      {/* Header and Add Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-panel p-6 rounded-3xl" id="scheduler-header">
        <div>
          <h1 className="text-xl font-sans font-semibold text-white">Social Scheduler & Calendar</h1>
          <p className="text-xs text-slate-400">Queue posts ethically with secure token queues. Set custom timezones.</p>
        </div>
        <button
          onClick={() => {
            setShowAddForm(!showAddForm);
            onAddLog("Toggle Add Post Form", "Success", "Opened scheduler form modal.");
          }}
          className="flex items-center justify-center gap-2 px-4 py-2.5 glass-button-primary text-white rounded-xl text-xs font-mono font-bold transition cursor-pointer"
          id="btn-add-schedule"
        >
          <Plus className="w-4 h-4" />
          <span>Schedule New Post</span>
        </button>
      </div>

      {/* Scheduler Dialog / Form Drawer */}
      {showAddForm && (
        <div className="glass-panel p-6 rounded-3xl border border-indigo-500/30 animate-in fade-in slide-in-from-top-4 duration-200" id="scheduler-form-panel">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-indigo-400">Configure Campaign Post</h3>
            <button 
              onClick={() => setShowAddForm(false)}
              className="text-slate-400 hover:text-slate-200 text-xs font-mono"
            >
              [Close]
            </button>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Target Pipeline Channel</label>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { key: "instagram", icon: "📸" },
                    { key: "tiktok", icon: "🎵" },
                    { key: "twitter", icon: "🐦" },
                    { key: "linkedin", icon: "💼" }
                  ].map((chan) => (
                    <button
                      key={chan.key}
                      type="button"
                      onClick={() => setPlatform(chan.key)}
                      className={`py-2 px-3 rounded-xl border text-center text-xs transition capitalize flex flex-col items-center gap-1 ${
                        platform === chan.key
                          ? "bg-indigo-500/10 border-indigo-500/40 text-indigo-300 font-bold"
                          : "bg-white/5 border border-white/10 text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      <span>{chan.icon}</span>
                      <span className="text-[9px] font-mono">{chan.key === "twitter" ? "X" : chan.key}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Media Image URL (Optional)</label>
                <div className="flex gap-2">
                  <div className="bg-white/5 p-3 rounded-lg border border-white/10 flex items-center justify-center text-slate-500">
                    <ImageIcon className="w-4 h-4" />
                  </div>
                  <input
                    type="url"
                    value={mediaUrl}
                    onChange={(e) => setMediaUrl(e.target.value)}
                    placeholder="https://images.unsplash.com/photo-..."
                    className="w-full glass-input p-3 rounded-xl text-xs placeholder-slate-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Scheduled Time</label>
                  <input
                    type="datetime-local"
                    value={scheduledTime}
                    required
                    onChange={(e) => setScheduledTime(e.target.value)}
                    className="w-full glass-input p-3 rounded-xl text-xs cursor-pointer text-slate-200"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Status Group</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full glass-input p-3 rounded-xl text-xs cursor-pointer text-slate-200"
                  >
                    <option value="scheduled" className="bg-slate-950 text-slate-300">Queue (Approved)</option>
                    <option value="draft" className="bg-slate-950 text-slate-300">Save as Draft</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Caption Text</label>
                <textarea
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="Draft your high-engagement caption here... Use hashtags safely."
                  required
                  rows={6}
                  className="w-full glass-input p-3 rounded-xl text-xs placeholder-slate-500 resize-none h-[170px]"
                />
              </div>

              <button
                type="submit"
                disabled={!caption.trim() || !scheduledTime}
                className="w-full glass-button-primary disabled:opacity-50 py-3 rounded-xl text-xs font-mono tracking-wider font-bold transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Confirm Pipeline Placement</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Calendars and Queues Split */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6" id="queues-calendar-grid">
        {/* Left Side: Queues Lists */}
        <div className="lg:col-span-2 space-y-6" id="queues-column">
          {/* Scheduled Pipeline */}
          <div className="glass-panel p-6 rounded-3xl space-y-4" id="scheduled-queue-box">
            <div className="flex justify-between items-center border-b border-white/5 pb-3">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-indigo-400" />
                <h3 className="text-sm font-sans font-semibold text-white">Approved Queue</h3>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[9px] font-mono bg-indigo-500/15 text-indigo-300">
                {scheduledQueue.length} Active
              </span>
            </div>

            <div className="space-y-3 max-h-[350px] overflow-y-auto pr-2" id="scheduled-list">
              {scheduledQueue.length > 0 ? (
                scheduledQueue.map((post) => (
                  <div key={post.id} className="glass-card-inner glass-panel-hover p-4 rounded-xl flex flex-col gap-3 group relative" id={`post-${post.id}`}>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <span className="text-xs">
                          {post.platform === "instagram" && "📸"}
                          {post.platform === "tiktok" && "🎵"}
                          {post.platform === "twitter" && "🐦"}
                          {post.platform === "linkedin" && "💼"}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400 capitalize">{post.platform}</span>
                      </div>
                      <button
                        onClick={() => onDeletePost(post.id)}
                        className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-rose-500/10 text-slate-400 hover:text-rose-400 rounded transition absolute right-3 top-3"
                        title="Delete Scheduled Post"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed font-sans">{post.caption}</p>

                    {post.mediaUrl && (
                      <div className="w-full h-16 rounded-lg overflow-hidden border border-white/5 shadow-inner">
                        <img referrerPolicy="no-referrer" src={post.mediaUrl} alt="Campaign visual" className="w-full h-full object-cover opacity-80" />
                      </div>
                    )}

                    <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 border-t border-white/5 pt-2.5">
                      <span className="flex items-center gap-1 text-indigo-300">
                        <Clock className="w-3 h-3" />
                        {new Date(post.scheduledTime).toLocaleDateString()} at {new Date(post.scheduledTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                      <span className="text-[9px] text-emerald-400 uppercase font-semibold">T-MINUS Q</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center p-8 text-xs text-slate-500 font-sans">
                  No scheduled items in campaign pipelines.
                </div>
              )}
            </div>
          </div>

          {/* Drafts Bin */}
          <div className="glass-panel p-6 rounded-3xl space-y-4" id="drafts-queue-box">
            <div className="flex justify-between items-center border-b border-white/5 pb-3">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-amber-400" />
                <h3 className="text-sm font-sans font-semibold text-white">Drafting Sandboxes</h3>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[9px] font-mono bg-amber-500/15 text-amber-300">
                {draftQueue.length} Pending
              </span>
            </div>

            <div className="space-y-3 max-h-[220px] overflow-y-auto pr-2" id="drafts-list">
              {draftQueue.length > 0 ? (
                draftQueue.map((post) => (
                  <div key={post.id} className="glass-card-inner glass-panel-hover p-4 rounded-xl flex flex-col gap-3 group relative" id={`draft-${post.id}`}>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <span className="text-xs">
                          {post.platform === "instagram" && "📸"}
                          {post.platform === "tiktok" && "🎵"}
                          {post.platform === "twitter" && "🐦"}
                          {post.platform === "linkedin" && "💼"}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400 capitalize">{post.platform}</span>
                      </div>
                      <button
                        onClick={() => onDeletePost(post.id)}
                        className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-rose-500/10 text-slate-400 hover:text-rose-400 rounded transition absolute right-3 top-3"
                        title="Delete Draft"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed font-sans">{post.caption}</p>

                    <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 border-t border-white/5 pt-2.5">
                      <span className="text-amber-300 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        Unapproved Sandbox
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center p-8 text-xs text-slate-500 font-sans">
                  Draft trash bin is clear.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Social Calendar Visual Track */}
        <div className="lg:col-span-3 glass-panel p-6 rounded-3xl space-y-6" id="visual-calendar-track">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-white">Visual Timeline</h2>
              <p className="text-xs text-slate-400">Chronological distribution pipeline across key time slots.</p>
            </div>
            <span className="text-xs font-mono text-indigo-400">July 2026</span>
          </div>

          {/* Simple interactive timeline slot grid */}
          <div className="grid grid-cols-7 gap-2.5 text-center text-xs font-mono text-slate-400 mb-2">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
              <span key={d} className="font-semibold text-slate-500 uppercase text-[10px] tracking-wider">{d}</span>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-2" id="calendar-days-grid">
            {/* Seed dates 13 to 19 July 2026 */}
            {[
              { day: 13, label: "Mon", active: false, posts: [] },
              { day: 14, label: "Tue", active: false, posts: [] },
              { day: 15, label: "Wed", active: true, isToday: true, posts: [] },
              { day: 16, label: "Thu", active: true, posts: posts.filter(p => p.scheduledTime.includes("07-16")) },
              { day: 17, label: "Fri", active: true, posts: posts.filter(p => p.scheduledTime.includes("07-17")) },
              { day: 18, label: "Sat", active: true, posts: posts.filter(p => p.scheduledTime.includes("07-18")) },
              { day: 19, label: "Sun", active: false, posts: [] }
            ].map((slot) => {
              const hasPosts = slot.posts.length > 0;
              return (
                <div 
                  key={slot.day} 
                  className={`min-h-[85px] p-2 rounded-xl border flex flex-col justify-between transition-all relative ${
                    slot.isToday 
                      ? "bg-indigo-500/5 border-indigo-500/40 shadow-inner" 
                      : slot.active 
                        ? "glass-card-inner border-white/5" 
                        : "bg-white/5 border border-white/5 opacity-40"
                  }`}
                  id={`calendar-slot-day-${slot.day}`}
                >
                  <div className="flex justify-between items-start">
                    <span className={`text-[10px] font-mono font-bold ${slot.isToday ? "text-indigo-400" : "text-slate-400"}`}>
                      {slot.day}
                    </span>
                    {slot.isToday && (
                      <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-ping" />
                    )}
                  </div>

                  {/* Little platform indicators inside calendar boxes */}
                  {hasPosts && (
                    <div className="flex flex-wrap gap-1 mt-1 justify-end">
                      {slot.posts.map((p) => (
                        <span 
                          key={p.id} 
                          title={p.caption}
                          className={`text-[9px] w-5 h-5 rounded flex items-center justify-center border font-mono select-none ${
                            p.platform === "instagram" ? "bg-pink-500/15 text-pink-400 border-pink-500/20" :
                            p.platform === "tiktok" ? "bg-slate-900 text-teal-400 border-slate-800" :
                            p.platform === "twitter" ? "bg-slate-900 text-sky-400 border-slate-800" :
                            "bg-indigo-500/15 text-indigo-300 border-indigo-500/20"
                          }`}
                        >
                          {p.platform === "instagram" ? "IG" : p.platform === "tiktok" ? "TT" : p.platform === "twitter" ? "X" : "LN"}
                        </span>
                      ))}
                    </div>
                  )}

                  <span className="text-[8px] text-slate-600 block text-left font-mono uppercase font-bold tracking-tight">
                    {slot.posts.length > 0 ? `${slot.posts.length} items` : ""}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="glass-card-inner p-4 rounded-xl flex flex-col gap-2 text-xs font-sans text-slate-400">
            <div className="flex items-center gap-1 text-slate-300 font-semibold text-xs">
              <Globe className="w-3.5 h-3.5 text-indigo-400" />
              <span>Timezone Consolidation Engine</span>
            </div>
            Pipeline processes scheduled times utilizing synchronized UTC targets, automatically calculating peak organic feed visibility for USA (EST/PST), UK (BST), and Pakistan (PKT) markets concurrently.
          </div>
        </div>
      </div>
    </div>
  );
}
