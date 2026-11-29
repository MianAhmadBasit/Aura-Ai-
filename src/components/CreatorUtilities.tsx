import React, { useState } from "react";
import { LinkInBio, MediaKit, BrandPackage } from "../types";
import { 
  Smartphone, Share2, Award, Settings, User, Eye, Plus, Trash2, 
  PlusCircle, Edit3, DollarSign, Globe, Percent, Sliders, CheckCircle
} from "lucide-react";

interface CreatorUtilitiesProps {
  linkInBio: LinkInBio;
  mediaKit: MediaKit;
  onUpdateLinkInBio: (data: Partial<LinkInBio>) => void;
  onUpdateMediaKit: (data: Partial<MediaKit>) => void;
  onAddLog: (action: string, status: string, details: string) => void;
}

export default function CreatorUtilities({
  linkInBio,
  mediaKit,
  onUpdateLinkInBio,
  onUpdateMediaKit,
  onAddLog
}: CreatorUtilitiesProps) {
  const [activeSubTab, setActiveSubTab] = useState<"linkinbio" | "mediakit">("linkinbio");
  const [copiedLink, setCopiedLink] = useState(false);

  // Link in bio form states
  const [profileTitle, setProfileTitle] = useState(linkInBio.title);
  const [profileBio, setProfileBio] = useState(linkInBio.bio);
  const [profileTheme, setProfileTheme] = useState(linkInBio.theme);

  // New link state
  const [newLinkLabel, setNewLinkLabel] = useState("");
  const [newLinkUrl, setNewLinkUrl] = useState("");

  // Media kit states
  const [mediakitName, setMediakitName] = useState(mediaKit.profileName);
  const [mediakitNiche, setMediakitNiche] = useState(mediaKit.niche);
  const [mediakitTagline, setMediakitTagline] = useState(mediaKit.tagline);

  // Brand packages states
  const [newPackageTitle, setNewPackageTitle] = useState("");
  const [newPackagePlatform, setNewPackagePlatform] = useState("TikTok + Instagram Reel");
  const [newPackagePrice, setNewPackagePrice] = useState("");
  const [newPackageDesc, setNewPackageDesc] = useState("");

  const handleShareLink = () => {
    navigator.clipboard.writeText(`https://bio.basit.growth/${linkInBio.username}`);
    setCopiedLink(true);
    onAddLog("Share Link-in-Bio URL", "Success", "Copied mock bio URL to clipboard.");
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleSaveBio = () => {
    onUpdateLinkInBio({
      title: profileTitle,
      bio: profileBio,
      theme: profileTheme
    });
    onAddLog("Save Link-In-Bio Details", "Success", "Link-in-bio metadata and theme updated successfully.");
  };

  const handleAddLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLinkLabel.trim() || !newLinkUrl.trim()) return;

    const newLink = {
      id: "lnk-" + Date.now(),
      label: newLinkLabel,
      url: newLinkUrl,
      clicks: 0,
      isActive: true
    };

    onUpdateLinkInBio({
      links: [...linkInBio.links, newLink]
    });

    setNewLinkLabel("");
    setNewLinkUrl("");
    onAddLog("Add Link-In-Bio URL Link", "Success", `Added link: "${newLinkLabel}" to active portfolio links.`);
  };

  const handleDeleteLink = (id: string) => {
    const updatedLinks = linkInBio.links.filter(l => l.id !== id);
    onUpdateLinkInBio({ links: updatedLinks });
    onAddLog("Delete Link-In-Bio URL Link", "Success", `Removed link ID: ${id} from bio portfolio.`);
  };

  const handleSaveMediaKit = () => {
    onUpdateMediaKit({
      profileName: mediakitName,
      niche: mediakitNiche,
      tagline: mediakitTagline
    });
    onAddLog("Save Media Kit Details", "Success", "Media kit metrics and niche metadata updated.");
  };

  const handleAddPackage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPackageTitle.trim() || !newPackagePrice) return;

    const newPkg: BrandPackage = {
      id: "pkg-" + Date.now(),
      title: newPackageTitle,
      platform: newPackagePlatform,
      description: newPackageDesc,
      price: parseFloat(newPackagePrice),
      deliverable: "Custom Integration Deliverable"
    };

    onUpdateMediaKit({
      packages: [...mediaKit.packages, newPkg]
    });

    setNewPackageTitle("");
    setNewPackagePrice("");
    setNewPackageDesc("");
    onAddLog("Add Media Kit Collaboration Package", "Success", `Added campaign package: "${newPackageTitle}" at price: $${newPackagePrice}.`);
  };

  const handleDeletePackage = (id: string) => {
    const updatedPkgs = mediaKit.packages.filter(p => p.id !== id);
    onUpdateMediaKit({ packages: updatedPkgs });
    onAddLog("Delete Media Kit Collaboration Package", "Success", `Removed package ID: ${id} from active brand services list.`);
  };

  const themesClasses = {
    "neon-midnight": "bg-slate-950 text-slate-100 border-fuchsia-500/20 bg-linear-to-b from-slate-950 to-indigo-950",
    "dark": "bg-neutral-950 text-neutral-100 border-neutral-800 bg-linear-to-b from-neutral-950 to-neutral-900",
    "swiss-modern": "bg-white text-slate-900 border-slate-200 bg-linear-to-b from-white to-slate-50",
    "warm-editorial": "bg-stone-100 text-stone-900 border-stone-200 bg-linear-to-b from-stone-100 to-amber-50/20"
  };

  const activeThemeClass = themesClasses[profileTheme as keyof typeof themesClasses] || themesClasses.dark;

  return (
    <div className="space-y-6" id="creator-utilities-container">
      {/* Sub Tabs */}
      <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 backdrop-blur-md" id="utilities-sub-tabs">
        <button
          onClick={() => setActiveSubTab("linkinbio")}
          className={`flex-1 py-2.5 rounded-lg text-xs font-mono tracking-wider uppercase transition ${
            activeSubTab === "linkinbio"
              ? "bg-indigo-600/30 border border-indigo-500/30 text-white font-semibold"
              : "text-slate-400 hover:text-slate-200"
          }`}
          id="btn-subtab-linkinbio"
        >
          Link-in-Bio Design Suite
        </button>
        <button
          onClick={() => setActiveSubTab("mediakit")}
          className={`flex-1 py-2.5 rounded-lg text-xs font-mono tracking-wider uppercase transition ${
            activeSubTab === "mediakit"
              ? "bg-indigo-600/30 border border-indigo-500/30 text-white font-semibold"
              : "text-slate-400 hover:text-slate-200"
          }`}
          id="btn-subtab-mediakit"
        >
          Media Kit Architect
        </button>
      </div>

      {/* --- LINK-IN-BIO BUILDER --- */}
      {activeSubTab === "linkinbio" && (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6" id="linkinbio-view">
          {/* Settings and Link Manager */}
          <div className="lg:col-span-3 space-y-6" id="linkinbio-settings">
            {/* Metadata Config */}
            <div className="glass-panel p-6 rounded-3xl space-y-4">
              <div>
                <h2 className="text-lg font-sans font-semibold text-white">Profile Customization</h2>
                <p className="text-xs text-slate-400">Configure your public-facing micro-page theme and values.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Display Name</label>
                  <input
                    type="text"
                    value={profileTitle}
                    onChange={(e) => setProfileTitle(e.target.value)}
                    className="w-full glass-input p-3 rounded-xl text-xs focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Theme styling</label>
                  <select
                    value={profileTheme}
                    onChange={(e) => setProfileTheme(e.target.value)}
                    className="w-full glass-input p-3 rounded-xl text-xs focus:border-indigo-500 cursor-pointer"
                  >
                    <option value="neon-midnight" className="bg-slate-950 text-slate-300">Midnight Neon (Premium)</option>
                    <option value="dark" className="bg-slate-950 text-slate-300">Stealth Dark (Minimalist)</option>
                    <option value="swiss-modern" className="bg-slate-950 text-slate-300">Swiss Modern (High-Contrast Light)</option>
                    <option value="warm-editorial" className="bg-slate-950 text-slate-300">Warm Editorial (Bookish Sand)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Short Bio</label>
                <textarea
                  value={profileBio}
                  onChange={(e) => setProfileBio(e.target.value)}
                  rows={2}
                  className="w-full glass-input p-3 rounded-xl text-xs placeholder-slate-500 resize-none"
                />
              </div>

              <button
                onClick={handleSaveBio}
                className="w-full glass-button-primary py-2.5 rounded-xl text-xs font-mono font-bold transition flex items-center justify-center gap-1.5"
                id="btn-save-bio-settings"
              >
                <CheckCircle className="w-4 h-4" />
                <span>Save Styling Preferences</span>
              </button>
            </div>

            {/* Links Editor */}
            <div className="glass-panel p-6 rounded-3xl space-y-4">
              <div>
                <h3 className="text-sm font-sans font-semibold text-white">Social Funnel Links</h3>
                <p className="text-xs text-slate-400">Direct traffic to lead magnets, Bootcamps, or calendar integrations.</p>
              </div>

              {/* Add link form */}
              <form onSubmit={handleAddLink} className="grid grid-cols-1 md:grid-cols-5 gap-3 items-end">
                <div className="md:col-span-2">
                  <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-1">Button Label</label>
                  <input
                    type="text"
                    value={newLinkLabel}
                    onChange={(e) => setNewLinkLabel(e.target.value)}
                    placeholder="e.g. Join My Free Masterclass"
                    required
                    className="w-full glass-input p-2.5 rounded-xl text-xs placeholder-slate-500"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-1">Destination URL</label>
                  <input
                    type="url"
                    value={newLinkUrl}
                    onChange={(e) => setNewLinkUrl(e.target.value)}
                    placeholder="https://example.com/masterclass"
                    required
                    className="w-full glass-input p-2.5 rounded-xl text-xs placeholder-slate-500"
                  />
                </div>

                <button
                  type="submit"
                  className="glass-button-secondary p-2.5 rounded-xl text-xs font-mono font-bold transition flex items-center justify-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Link</span>
                </button>
              </form>

              {/* Active list */}
              <div className="space-y-2 mt-4" id="bio-links-editor-list">
                {linkInBio.links.map((link) => (
                  <div key={link.id} className="glass-card-inner glass-panel-hover p-3.5 rounded-xl flex justify-between items-center gap-3">
                    <div>
                      <h4 className="text-xs font-semibold text-slate-200">{link.label}</h4>
                      <p className="text-[10px] text-slate-500 truncate max-w-xs">{link.url}</p>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <div className="text-right">
                        <span className="text-[10px] font-mono text-indigo-400 block">{link.clicks || 0} clicks</span>
                      </div>
                      <button
                        onClick={() => handleDeleteLink(link.id)}
                        className="p-1 hover:bg-rose-500/10 text-slate-400 hover:text-rose-400 rounded transition"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Real-time Viewport Mock */}
          <div className="lg:col-span-2 flex flex-col items-center justify-start p-2" id="linkinbio-preview-container">
            <span className="text-[10px] font-mono text-slate-500 mb-2 uppercase tracking-widest flex items-center gap-1">
              <Eye className="w-3 h-3" />
              Live Phone Mockup
            </span>

            {/* Simulated Smartphone Shell */}
            <div className="w-[280px] h-[540px] rounded-[36px] bg-black/60 p-3 border-4 border-white/10 backdrop-blur-lg shadow-2xl relative overflow-hidden flex flex-col justify-between" id="phone-shell">
              {/* Phone Camera Notch */}
              <div className="w-24 h-4 bg-slate-800 rounded-full mx-auto absolute top-1.5 left-1/2 -translate-x-1/2 z-10" />

              {/* Inner screen container with scrollable theme preview */}
              <div className={`flex-1 rounded-[28px] p-5 pt-8 overflow-y-auto ${activeThemeClass} relative flex flex-col justify-start items-center text-center`} id="phone-screen">
                {/* Profile Pic */}
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-indigo-500/20 shadow-lg mt-3">
                  <img referrerPolicy="no-referrer" src={linkInBio.profilePic} alt="Profile" className="w-full h-full object-cover" />
                </div>

                <h3 className="text-xs font-bold font-sans mt-3 tracking-tight">{profileTitle}</h3>
                <p className="text-[9px] opacity-75 leading-relaxed mt-1 max-w-[190px]">{profileBio}</p>

                {/* Simulated Link buttons */}
                <div className="w-full space-y-2.5 mt-5">
                  {linkInBio.links.map((lnk) => (
                    <a
                      key={lnk.id}
                      href="#lnk"
                      onClick={(e) => {
                        e.preventDefault();
                        onUpdateLinkInBio({
                          links: linkInBio.links.map(l => l.id === lnk.id ? { ...l, clicks: (l.clicks || 0) + 1 } : l)
                        });
                        onAddLog("Simulated Bio Link Click", "Success", `Visitor clicked link: "${lnk.label}". Simulated analytics tracker updated.`);
                      }}
                      className="block w-full py-2.5 px-3 rounded-xl border text-[10px] font-semibold text-center hover:scale-[1.01] transition-all truncate"
                      style={{
                        backgroundColor: profileTheme === "swiss-modern" ? "rgba(0,0,0,0.03)" : "rgba(255,255,255,0.06)",
                        borderColor: profileTheme === "swiss-modern" ? "rgba(0,0,0,0.1)" : "rgba(255,255,255,0.1)"
                      }}
                    >
                      {lnk.label}
                    </a>
                  ))}
                </div>

                {/* Custom Branding Footer */}
                <div className="mt-8 text-[8px] opacity-40 font-mono">
                  ⚡ bio.basit.growth/{linkInBio.username}
                </div>
              </div>
            </div>

            <button
              onClick={handleShareLink}
              className="mt-4 px-4 py-2 glass-button-secondary text-slate-300 rounded-lg text-xs font-mono transition flex items-center gap-1.5"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{copiedLink ? "Link Copied!" : "Copy Live Bio URL"}</span>
            </button>
          </div>
        </div>
      )}

      {/* --- MEDIA KIT BUILDER --- */}
      {activeSubTab === "mediakit" && (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6" id="mediakit-view">
          {/* Metadata & Services Designer */}
          <div className="lg:col-span-3 space-y-6" id="mediakit-settings">
            {/* Biography Details */}
            <div className="glass-panel p-6 rounded-3xl space-y-4">
              <div>
                <h2 className="text-lg font-sans font-semibold text-white">Media Kit Branding</h2>
                <p className="text-xs text-slate-400">Configure public outreach metrics and brand pitching pitches.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Pitching Name</label>
                  <input
                    type="text"
                    value={mediakitName}
                    onChange={(e) => setMediakitName(e.target.value)}
                    className="w-full glass-input p-3 rounded-xl text-xs focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Content Niche Segment</label>
                  <input
                    type="text"
                    value={mediakitNiche}
                    onChange={(e) => setMediakitNiche(e.target.value)}
                    className="w-full glass-input p-3 rounded-xl text-xs focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Hook Campaign Tagline</label>
                <textarea
                  value={mediakitTagline}
                  onChange={(e) => setMediakitTagline(e.target.value)}
                  rows={2}
                  className="w-full glass-input p-3 rounded-xl text-xs placeholder-slate-500 resize-none"
                />
              </div>

              <button
                onClick={handleSaveMediaKit}
                className="w-full glass-button-primary py-2.5 rounded-xl text-xs font-mono font-bold transition"
              >
                Save Pitching Details
              </button>
            </div>

            {/* Campaign Integration Packages */}
            <div className="glass-panel p-6 rounded-3xl space-y-4">
              <div>
                <h3 className="text-sm font-sans font-semibold text-white">Brand Collaboration Packages</h3>
                <p className="text-xs text-slate-400">Provide predefined legal integrations, packages, and prices.</p>
              </div>

              {/* Add Package form */}
              <form onSubmit={handleAddPackage} className="space-y-3 glass-card-inner p-4 rounded-xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Package Title</label>
                    <input
                      type="text"
                      value={newPackageTitle}
                      onChange={(e) => setNewPackageTitle(e.target.value)}
                      placeholder="e.g. 1x Dedicated TikTok Sponsorship"
                      required
                      className="w-full glass-input p-2 rounded-xl text-xs placeholder-slate-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Price Rate (USD)</label>
                    <input
                      type="number"
                      value={newPackagePrice}
                      onChange={(e) => setNewPackagePrice(e.target.value)}
                      placeholder="500"
                      required
                      className="w-full glass-input p-2 rounded-xl text-xs placeholder-slate-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Deliverables / Description</label>
                  <input
                    type="text"
                    value={newPackageDesc}
                    onChange={(e) => setNewPackageDesc(e.target.value)}
                    placeholder="e.g. 60-second video + Link support for 7 days"
                    className="w-full glass-input p-2 rounded-xl text-xs placeholder-slate-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full glass-button-secondary py-2 rounded-lg text-xs font-mono transition flex items-center justify-center gap-1"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Insert Package Rate</span>
                </button>
              </form>

              {/* Packages List */}
              <div className="space-y-2 mt-4" id="media-kit-packages-list">
                {mediaKit.packages.map((pkg) => (
                  <div key={pkg.id} className="glass-card-inner glass-panel-hover p-4 rounded-xl flex justify-between items-start gap-3">
                    <div className="space-y-1">
                      <h4 className="text-xs font-semibold text-slate-200">{pkg.title}</h4>
                      <p className="text-[10px] text-indigo-400 font-mono capitalize">{pkg.platform}</p>
                      <p className="text-[10px] text-slate-400 leading-normal">{pkg.description}</p>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <span className="text-xs font-mono font-bold text-emerald-400">${pkg.price}</span>
                      <button
                        onClick={() => handleDeletePackage(pkg.id)}
                        className="p-1 hover:bg-rose-500/10 text-slate-400 hover:text-rose-400 rounded transition"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Media Kit Visual Card Mock */}
          <div className="lg:col-span-2 space-y-4" id="mediakit-preview-container">
            <span className="text-[10px] font-mono text-slate-500 block uppercase tracking-widest text-center">
              Active Brand Kit Card
            </span>

            <div className="glass-panel p-5 rounded-3xl space-y-5" id="mediakit-preview-card">
              <div className="flex items-start gap-3 pb-3 border-b border-white/5">
                <div className="w-12 h-12 glass-card-inner rounded-xl flex items-center justify-center text-xl shadow-inner">
                  🤝
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white leading-tight">{mediakitName}</h3>
                  <p className="text-[10px] text-indigo-400 font-mono capitalize">{mediakitNiche}</p>
                </div>
              </div>

              {/* Tagline */}
              <blockquote className="text-xs italic text-slate-300 glass-card-inner p-3 rounded-xl leading-relaxed font-sans">
                "{mediakitTagline}"
              </blockquote>

              {/* Live metrics aggregates */}
              <div className="grid grid-cols-3 gap-2 text-center" id="mediakit-preview-stats">
                <div className="glass-card-inner p-2.5 rounded-xl">
                  <span className="text-[9px] font-mono text-slate-500 uppercase block">Aggregate Reach</span>
                  <span className="text-xs font-bold text-white font-mono mt-0.5">{(mediaKit.aggregateMetrics.totalReach / 1000).toFixed(1)}k+</span>
                </div>
                <div className="glass-card-inner p-2.5 rounded-xl">
                  <span className="text-[9px] font-mono text-slate-500 uppercase block">Engagement</span>
                  <span className="text-xs font-bold text-white font-mono mt-0.5">{mediaKit.aggregateMetrics.engagementRate}</span>
                </div>
                <div className="glass-card-inner p-2.5 rounded-xl">
                  <span className="text-[9px] font-mono text-slate-500 uppercase block">Monthly Views</span>
                  <span className="text-xs font-bold text-white font-mono mt-0.5">{mediaKit.aggregateMetrics.avgMonthlyViews}</span>
                </div>
              </div>

              {/* Geographical Demographics Percentage Bars */}
              <div className="space-y-3 glass-card-inner p-4.5 rounded-xl">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block font-semibold mb-1">Audience Demographics</span>
                
                {mediaKit.demographics.map((demo) => (
                  <div key={demo.country} className="space-y-1">
                    <div className="flex justify-between text-[10px] font-mono text-slate-300">
                      <span>{demo.country} Traffic</span>
                      <span>{demo.percentage}%</span>
                    </div>
                    <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden border border-slate-800">
                      <div className="bg-indigo-500 h-full rounded-full" style={{ width: `${demo.percentage}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Registered Badge */}
              <div className="flex items-center gap-2 justify-center py-2 bg-indigo-500/5 rounded-lg border border-indigo-500/10 text-[9px] font-mono text-indigo-300 tracking-wider uppercase">
                <Award className="w-3.5 h-3.5" />
                <span>Audited Social Reach • Growth Secure</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
