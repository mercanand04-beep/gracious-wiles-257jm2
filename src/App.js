import React, { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  Area,
  ComposedChart,
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from "recharts";
import {
  AlertTriangle,
  TrendingDown,
  TrendingUp,
  Minus,
  Globe,
  Plane,
  FileText,
  DollarSign,
  Activity,
  Calendar,
  ShieldAlert,
  ExternalLink,
  RefreshCw,
  Share2,
  Filter,
  Download,
  Search,
  Sparkles,
  X,
  Send,
  Bot,
  Loader2,
  MapPin,
  MessageSquare,
  Bookmark,
  Settings,
  Bell,
  Plus,
  Trash2,
  Map,
  LayoutDashboard,
  HelpCircle,
  Printer,
  Edit3,
  Save,
} from "lucide-react";

/* Firebase Imports - Handled gracefully if missing in Vercel */
import { initializeApp } from "firebase/app";
import {
  getAuth,
  signInAnonymously,
  onAuthStateChanged,
  signInWithCustomToken,
} from "firebase/auth";
import {
  getFirestore,
  doc,
  onSnapshot,
  collection,
  setDoc,
} from "firebase/firestore";

const trendData = [
  { date: "May 08", score: 3 },
  { date: "May 09", score: 4 },
  { date: "May 10", score: 3 },
  { date: "May 11", score: 5 },
  { date: "May 12", score: 7 },
  { date: "May 13", score: 6 },
  { date: "May 14", score: 9 },
  { date: "May 15", forecast: 8 },
  { date: "May 16", forecast: 7 },
  { date: "May 17", forecast: 8 },
  { date: "May 18", forecast: 9 },
];

const regionalThreats = [
  { region: "SE Asia Competitors", threat: 9, fullMark: 10 },
  { region: "Middle East (Fuel)", threat: 8, fullMark: 10 },
  { region: "North America", threat: 6, fullMark: 10 },
  { region: "Europe", threat: 4, fullMark: 10 },
  { region: "Oceania", threat: 2, fullMark: 10 },
  { region: "South Asia (Source)", threat: 8, fullMark: 10 },
];

const benchmarkData = [
  {
    id: 5,
    destination: "Singapore (Home)",
    flight: { level: "Very High", desc: "$600+ avg" },
    visa: { level: "High", desc: "Pre-approved" },
    currency: { level: "Unfavorable", desc: "1 SGD = ~62 INR" },
    threat: "Baseline",
  },
  {
    id: 1,
    destination: "Thailand",
    flight: { level: "High", desc: "$450+ avg" },
    visa: { level: "Low", desc: "Visa-Free" },
    currency: { level: "Favorable", desc: "1 THB = ~2.2 INR" },
    threat: "High",
  },
  {
    id: 2,
    destination: "Malaysia",
    flight: { level: "Medium", desc: "$300+ avg" },
    visa: { level: "Low", desc: "Visa-Free" },
    currency: { level: "Neutral", desc: "1 MYR = ~17.5 INR" },
    threat: "High",
  },
  {
    id: 3,
    destination: "Dubai (UAE)",
    flight: { level: "Low", desc: "$250+ avg" },
    visa: { level: "Medium", desc: "E-Visa" },
    currency: { level: "Unfavorable", desc: "1 AED = ~22.5 INR" },
    threat: "High",
  },
  {
    id: 4,
    destination: "Vietnam",
    flight: { level: "High", desc: "$500+ avg" },
    visa: { level: "Medium", desc: "E-Visa" },
    currency: { level: "Favorable", desc: "1 INR = ~300 VND" },
    threat: "Medium",
  },
];

const updatedRealData = {
  date: "May 14, 2026",
  daily_summary:
    "Major supply constraints flagged today directly threatening Singapore's Q3 inbound targets. Air India is canceling ~400 international flights monthly through August due to Middle East tensions driving up fuel costs, significantly impacting SG capacity. Meanwhile, direct competitors Thailand and Malaysia have extended visa-free entry for Indians through 2026 to capture the shifting demand. Action recommended on airline partnerships to defend IVA.",
  priority_score: 9,
  market_sentiment: "Bearish for SG Share",
  key_findings: [
    {
      id: 1,
      date_added: "2026-05-14",
      category: "Aviation",
      headline:
        "Air India to cancel 400 international flights monthly till August",
      score: 9,
      impact:
        "Soaring jet fuel prices and Middle East airspace restrictions force AI to cut flights to Singapore (SIN), Bangkok, and Ho Chi Minh City. Expect severe seat constraints and fare spikes out of DEL/BOM.",
      source_link: "https://example.com/aviation",
    },
    {
      id: 2,
      date_added: "2026-05-14",
      category: "Visa/Policy",
      headline:
        "Thailand and Malaysia extend visa-free entry for Indians through 2026",
      score: 8,
      impact:
        "Aggressive move by our direct competitors to secure Indian market share amid flight disruptions. This widens the visa-friction gap between Singapore and neighboring hubs.",
      source_link: "https://example.com/visa",
    },
    {
      id: 3,
      date_added: "2026-05-14",
      category: "Geopolitics",
      headline:
        "Middle East crisis fuels oil shock, crippling airline expansion",
      score: 8,
      impact:
        "Geopolitical friction is directly increasing operational costs for carriers flying the India-SG route. This external shock acts as a major headwind for our summer travel season.",
      source_link: "https://example.com/geo",
    },
    {
      id: 4,
      date_added: "2026-05-10",
      category: "Competitor Activity",
      headline: "US targeting Indian market aggressively; aims for $55B pie",
      score: 6,
      impact:
        "The US is recognizing India as its fastest-growing outbound market, focusing on MICE and luxury segments. Increased marketing spend will pull premium long-haul travelers away from Singapore.",
      source_link: "https://example.com/comp",
    },
    {
      id: 5,
      date_added: "2026-05-10",
      category: "Consumer Trend",
      headline: "Indian travellers shifting to premium, bespoke experiences",
      score: 5,
      impact:
        "Travelers are moving beyond 'checklist tourism'. Singapore must emphasize its luxury, slow-travel, and exclusive event offerings (like F1/concerts) to justify the higher price point.",
      source_link: "https://example.com/trend",
    },
  ],
};

const spotReportRawText = `Spot Report – IMESA 13 May 2026 
 
Summary 
This spot report keeps ExCo apprised on RO’s prelim assessment of 2 recent India market developments arising from the ongoing Middle East (ME) crisis that have implications on India outbound travel demand and aviation capacity.
 
Background 
Development #1 - Air India’s suspension and reduction of international flights 
Earlier today, Air India announced that it would suspend and reduce several international flights for ~3 months from Jun 2026. Delhi-Singapore is reduced from 24x weekly to 14x weekly. Chennai-Singapore is temporarily suspended.
 
Preliminary Implications Assessment 
Capacity reductions across the India–SG corridor are substantial. Delhi capacity will fall by ~42%. Taken together, the reductions would remove approximately 5,744 weekly Air India seats from the India–SG corridor. 
 
RO’s Next Steps 
Our collaboration plans with Air India will be reviewed and adjusted accordingly. RO will continue monitoring airfare movements closely and maintain active engagement with other airline partners.`;

let firebaseApp, auth, db;
try {
  const configStr =
    typeof __firebase_config !== "undefined" ? __firebase_config : "{}";
  const config = JSON.parse(configStr);
  if (Object.keys(config).length > 0) {
    firebaseApp = initializeApp(config);
    auth = getAuth(firebaseApp);
    db = getFirestore(firebaseApp);
  }
} catch (e) {
  console.warn(
    "Firebase config missing. Running safely in Local Offline Mode."
  );
}
const appId = typeof __app_id !== "undefined" ? __app_id : "sg-iva-local";

const getBadgeStyle = (level) => {
  if (level.includes("Low") || level.includes("Favorable"))
    return "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20";
  if (level.includes("Medium") || level.includes("Neutral"))
    return "bg-amber-500/10 text-amber-400 border border-amber-500/20";
  return "bg-rose-500/10 text-rose-400 border border-rose-500/20";
};

const getScoreColor = (score) => {
  if (score >= 8) return "text-rose-500 bg-rose-500/10 border-rose-500/20";
  if (score >= 5) return "text-amber-500 bg-amber-500/10 border-amber-500/20";
  return "text-emerald-500 bg-emerald-500/10 border-emerald-500/20";
};

const getCategoryIcon = (category) => {
  switch (category) {
    case "Aviation":
      return <Plane className="w-5 h-5" />;
    case "Visa/Policy":
      return <FileText className="w-5 h-5" />;
    case "Currency":
      return <DollarSign className="w-5 h-5" />;
    case "Competitor Activity":
      return <Globe className="w-5 h-5" />;
    case "Geopolitics":
      return <ShieldAlert className="w-5 h-5" />;
    default:
      return <Activity className="w-5 h-5" />;
  }
};

const InfoTooltip = ({ text }) => (
  <div className="relative flex items-center group ml-1.5 inline-flex print:hidden z-[100]">
    <HelpCircle className="w-4 h-4 text-slate-500 cursor-help group-hover:text-indigo-400 transition-colors" />
    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3 bg-slate-800 border border-slate-700 text-xs text-slate-200 leading-relaxed rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all pointer-events-none font-normal text-center tracking-normal">
      {text}
      <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-[1px] border-[6px] border-transparent border-t-slate-700"></div>
    </div>
  </div>
);

const StatCard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  colorClass,
  tooltip,
}) => (
  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex items-start justify-between shadow-lg">
    <div>
      <div className="flex items-center text-slate-400 text-sm font-medium mb-1 z-50">
        {title} {tooltip && <InfoTooltip text={tooltip} />}
      </div>
      <h3 className="text-3xl font-bold text-white mb-2">{value}</h3>
      <p className={`text-sm font-medium ${colorClass}`}>{subtitle}</p>
    </div>
    <div
      className={`p-3 rounded-xl ${colorClass
        .replace("text-", "bg-")
        .replace("/10", "/20")} bg-opacity-20`}
    >
      <Icon className={`w-6 h-6 ${colorClass.split(" ")[0]}`} />
    </div>
  </div>
);

const FindingCard = ({ finding, globalComments, onAddComment }) => {
  const [isCommentOpen, setIsCommentOpen] = useState(false);
  const [commentText, setCommentText] = useState("");
  const comments = globalComments[finding.id] || [];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onAddComment(finding.id, commentText);
    setCommentText("");
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg flex flex-col h-full hover:border-slate-700 transition-colors">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-slate-800 rounded-lg text-indigo-400">
            {getCategoryIcon(finding.category)}
          </div>
          <div className="flex flex-col">
            <span className="text-indigo-400 font-semibold text-sm uppercase">
              {finding.category}
            </span>
            <span className="text-slate-500 text-xs mt-0.5">
              {finding.date_added || "May 14, 2026"}
            </span>
          </div>
        </div>
        <div
          className={`px-3 py-1 rounded-full border text-sm font-bold flex items-center space-x-1 ${getScoreColor(
            finding.score
          )}`}
        >
          <span>Risk:</span>
          <span>{finding.score}/10</span>
        </div>
      </div>
      <h4 className="text-lg font-bold text-slate-100 mb-3 flex-grow">
        {finding.headline}
      </h4>
      <div className="bg-slate-950 rounded-xl p-4 border border-slate-800/50 mb-4">
        <p className="text-slate-400 text-sm leading-relaxed mb-3">
          <span className="font-semibold text-slate-300">SG Impact:</span>{" "}
          {finding.impact}
        </p>
        {finding.source_link && (
          <a
            href={finding.source_link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-1 text-xs font-medium text-indigo-400 hover:text-indigo-300"
          >
            <ExternalLink className="w-3 h-3" /> <span>Verify Source</span>
          </a>
        )}
      </div>
      <div className="border-t border-slate-800 pt-4 mt-auto">
        <button
          onClick={() => setIsCommentOpen(!isCommentOpen)}
          className="flex items-center gap-2 text-sm text-slate-400 hover:text-indigo-400"
        >
          <MessageSquare className="w-4 h-4" /> {comments.length} Comments
        </button>
        {isCommentOpen && (
          <div className="mt-4 space-y-3">
            <div className="space-y-2 max-h-32 overflow-y-auto pr-2">
              {comments.map((c, i) => (
                <div key={i} className="bg-slate-800/50 p-2.5 rounded-lg">
                  <p className="text-xs font-bold text-indigo-300">
                    {c.user}{" "}
                    <span className="text-slate-500 font-normal">{c.time}</span>
                  </p>
                  <p className="text-sm text-slate-300">{c.text}</p>
                </div>
              ))}
            </div>
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Tag team..."
                className="flex-1 bg-slate-950 border border-slate-700 text-sm rounded-lg px-3 py-2 text-slate-200 outline-none focus:border-indigo-500"
              />
              <button
                type="submit"
                className="bg-indigo-600 text-white p-2 rounded-lg hover:bg-indigo-500"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default function App() {
  const [data, setData] = useState(updatedRealData);
  const [user, setUser] = useState({ uid: "local-admin" });
  const [isUpdating, setIsUpdating] = useState(false);
  const [lastUpdated, setLastUpdated] = useState("Just now");

  // Navigation & Filters
  const [activeTab, setActiveTab] = useState("overview");
  const [timeFilter, setTimeFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [impactFilter, setImpactFilter] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");

  // Custom Modules
  const [watchlist, setWatchlist] = useState(["Air India", "Visa", "Thailand"]);
  const [newWatchlistTag, setNewWatchlistTag] = useState("");
  const [comments, setComments] = useState({
    1: [
      {
        user: "ExCo_Sarah",
        time: "1h ago",
        text: "Does this mean we shift our Q3 marketing focus to compensate?",
      },
    ],
  });

  // Settings & AI
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isAIPanelOpen, setIsAIPanelOpen] = useState(false);
  const [aiQuery, setAiQuery] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [isAILoading, setIsAILoading] = useState(false);
  const [webhookUrl, setWebhookUrl] = useState(
    "https://hooks.n8n.cloud/webhook/sg-alerts"
  );

  // Spot Reports
  const [reports, setReports] = useState([
    {
      id: 2,
      date: "May 14, 2026",
      title: "IMESA - Aviation Supply Crisis",
      content: spotReportRawText,
    },
    {
      id: 1,
      date: "May 02, 2026",
      title: "IMESA - Visa Processing Delays",
      content:
        "Spot Report – 02 May 2026\n\nSummary\nVisa processing backlogs in tier-2 Indian cities present an opportunity for SG to capture short-haul demand.\n\nRO’s Next Steps\nLaunch digital campaigns.",
    },
  ]);
  const [selectedReportId, setSelectedReportId] = useState(2);
  const [reportText, setReportText] = useState(spotReportRawText);
  const [isEditingReport, setIsEditingReport] = useState(false);
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);

  const handleManualUpdate = async () => {
    setIsUpdating(true);
    // Simulate network delay for UI feedback
    setTimeout(() => {
      setLastUpdated("Updated just now");
      setIsUpdating(false);
    }, 1500);
  };

  const handleExportCSV = () => {
    const csvContent =
      "Date,Category,Headline,Risk,Impact\n" +
      data.key_findings
        .map(
          (f) =>
            `${f.date_added},${f.category},"${f.headline}",${f.score},"${f.impact}"`
        )
        .join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(
      new Blob([csvContent], { type: "text/csv" })
    );
    link.download = `SG_Intelligence_${
      new Date().toISOString().split("T")[0]
    }.csv`;
    link.click();
  };

  const handleAskAI = async () => {
    if (!aiQuery.trim()) return;
    setIsAILoading(true);
    setAiResponse("");

    // Simulate API Call Fallback if no real key is present in Vercel
    setTimeout(() => {
      setAiResponse(
        `Based on the dashboard data, **Air India's reduction in flights** is the primary driver of disruption. Concurrently, Thailand's visa-free extension poses a **direct threat to Singapore's short-haul leisure segment**.\n\nI recommend utilizing the Spot Report tab to brief ExCo on these dual threats immediately.`
      );
      setIsAILoading(false);
    }, 2000);
  };

  const handleGenerateAIReport = async () => {
    setIsGeneratingReport(true);
    setTimeout(() => {
      const mockDraft = `Spot Report – IMESA ${new Date().toLocaleDateString(
        "en-GB"
      )}\n\nSummary\nBased on today's intelligence, escalating flight disruptions and competitor visa policies threaten our Q3 IVA targets.\n\nBackground\nAir India has signaled severe flight reductions across key routes including Delhi and Mumbai due to external fuel shocks. Simultaneously, competitors like Thailand are actively manipulating visa policies.\n\nPreliminary Implications Assessment\nSingapore faces a dual-threat of reduced direct seat capacity resulting in higher airfares, coupled with increased friction compared to regional competitors.\n\nRO’s Next Steps\n1. Accelerate digital campaigns targeting premium segments.\n2. Engage IndiGo to assess if supplementary capacity can be deployed.`;
      const newReport = {
        id: Date.now(),
        date: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "2-digit",
          year: "numeric",
        }),
        title: `AI Draft - ${new Date().toLocaleDateString("en-GB")}`,
        content: mockDraft,
      };
      setReports([newReport, ...reports]);
      setSelectedReportId(newReport.id);
      setReportText(newReport.content);
      setIsGeneratingReport(false);
    }, 2500);
  };

  const filteredFindings = data.key_findings.filter((f) => {
    const matchesCategory =
      categoryFilter === "All" || f.category === categoryFilter;
    const matchesImpact = f.score >= impactFilter;
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch =
      !searchQuery ||
      f.headline.toLowerCase().includes(searchLower) ||
      f.impact.toLowerCase().includes(searchLower);
    let matchesWatchlist = true;
    if (activeTab === "watchlist" && watchlist.length > 0) {
      matchesWatchlist = watchlist.some(
        (tag) =>
          f.headline.toLowerCase().includes(tag.toLowerCase()) ||
          f.impact.toLowerCase().includes(tag.toLowerCase())
      );
    }
    return (
      matchesCategory && matchesImpact && matchesSearch && matchesWatchlist
    );
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans print:bg-white print:text-black">
      {/* Top Header - Mobile Responsive stack */}
      <div className="bg-slate-900 border-b border-slate-800 sticky top-0 z-30 shadow-md print:hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight flex items-center gap-3">
                <ShieldAlert className="w-7 h-7 text-indigo-500" /> SG IVA
                Command Center
              </h1>
              <div className="flex items-center gap-3 mt-1.5 text-xs font-medium text-slate-400 flex-wrap">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" /> {data.date}
                </span>
                <span className="w-1 h-1 rounded-full bg-slate-700 hidden sm:block"></span>
                <span className="flex items-center gap-1 text-emerald-400">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>{" "}
                  Live Sync Active
                </span>
                <span className="text-slate-500 ml-2 hidden sm:block">
                  | {lastUpdated}
                </span>
              </div>
            </div>

            {/* Mobile Scrollable Actions */}
            <div className="flex gap-2 w-full lg:w-auto overflow-x-auto pb-2 lg:pb-0 hide-scrollbar">
              <button
                onClick={() => setIsAIPanelOpen(true)}
                className="flex-shrink-0 flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 rounded-lg text-sm font-medium shadow-lg shadow-indigo-500/20 whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4" /> Ask AI Analyst
              </button>
              <button
                onClick={handleManualUpdate}
                disabled={isUpdating}
                className="flex-shrink-0 flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2.5 rounded-lg text-sm font-medium border border-slate-700 whitespace-nowrap"
              >
                <RefreshCw
                  className={`w-4 h-4 ${
                    isUpdating ? "animate-spin text-indigo-400" : ""
                  }`}
                />{" "}
                Refresh Data
              </button>
              <button
                onClick={handleExportCSV}
                className="flex-shrink-0 flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap"
              >
                <Download className="w-4 h-4" /> Export
              </button>
              <button
                onClick={() => setIsSettingsOpen(true)}
                className="flex-shrink-0 flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-2.5 rounded-lg text-sm"
              >
                <Settings className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex gap-6 mt-6 border-b border-slate-800 overflow-x-auto hide-scrollbar">
            {[
              {
                id: "overview",
                icon: LayoutDashboard,
                label: "Overview",
                desc: "AI forecasts and scorecards.",
              },
              {
                id: "geo",
                icon: Map,
                label: "Geo-Threats",
                desc: "Radar map & competitor matrix.",
              },
              {
                id: "watchlist",
                icon: Bookmark,
                label: "Watchlist",
                desc: "Custom keyword feed.",
              },
              {
                id: "reports",
                icon: FileText,
                label: "Spot Reports",
                desc: "ExCo formatted documents.",
              },
            ].map((tab) => (
              <div
                key={tab.id}
                className="relative flex items-center pb-3 group cursor-pointer"
                onClick={() => setActiveTab(tab.id)}
              >
                <button
                  className={`flex items-center gap-2 text-sm font-bold whitespace-nowrap ${
                    activeTab === tab.id
                      ? "text-indigo-400"
                      : "text-slate-500 hover:text-slate-300"
                  }`}
                >
                  <tab.icon className="w-4 h-4" /> {tab.label}
                </button>
                <InfoTooltip text={tab.desc} />
                {activeTab === tab.id && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-500 rounded-t-full"></span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 md:p-8 space-y-8">
        {}
        {activeTab === "reports" && (
          <div className="flex flex-col lg:flex-row gap-6">
            <div className="w-full lg:w-1/4 space-y-4 print:hidden">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 h-[600px] flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white font-bold flex items-center gap-2">
                    <Bookmark className="w-4 h-4 text-indigo-400" /> Archive
                  </h3>
                  <button
                    onClick={handleGenerateAIReport}
                    disabled={isGeneratingReport}
                    className="flex items-center gap-1.5 bg-indigo-600 text-white px-2.5 py-1.5 rounded-lg text-xs font-bold disabled:opacity-50"
                  >
                    {isGeneratingReport ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Sparkles className="w-3.5 h-3.5" />
                    )}{" "}
                    Auto-Draft
                  </button>
                </div>
                <div className="space-y-2 overflow-y-auto flex-grow pr-2">
                  {reports.map((r) => (
                    <div
                      key={r.id}
                      onClick={() => {
                        setSelectedReportId(r.id);
                        setReportText(r.content);
                        setIsEditingReport(false);
                      }}
                      className={`p-3 rounded-xl cursor-pointer border ${
                        selectedReportId === r.id
                          ? "bg-indigo-600/20 border-indigo-500/50 text-indigo-100"
                          : "bg-slate-950 border-slate-800 text-slate-400"
                      }`}
                    >
                      <div className="text-xs mb-1">
                        <Calendar className="w-3 h-3 inline mr-1" />
                        {r.date}
                      </div>
                      <div className="text-sm font-medium">{r.title}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="w-full lg:w-3/4 bg-slate-900 border border-slate-800 rounded-2xl print:border-none print:bg-white text-slate-200 print:text-black shadow-xl">
              <div className="bg-slate-950 p-6 border-b border-slate-800 flex justify-between items-center rounded-t-2xl print:hidden">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <FileText className="w-5 h-5 text-indigo-400" /> Executive
                  Spot Report
                </h2>
                <div className="flex gap-3">
                  {isEditingReport ? (
                    <button
                      onClick={() => {
                        setIsEditingReport(false);
                        setReports(
                          reports.map((r) =>
                            r.id === selectedReportId
                              ? { ...r, content: reportText }
                              : r
                          )
                        );
                      }}
                      className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2"
                    >
                      <Save className="w-4 h-4" /> Save
                    </button>
                  ) : (
                    <button
                      onClick={() => setIsEditingReport(true)}
                      className="bg-slate-800 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2"
                    >
                      <Edit3 className="w-4 h-4" /> Edit
                    </button>
                  )}
                  <button
                    onClick={() => window.print()}
                    className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2"
                  >
                    <Printer className="w-4 h-4" /> Download PDF
                  </button>
                </div>
              </div>
              <div className="p-8 md:p-12 max-w-4xl mx-auto font-serif text-[15px] leading-relaxed min-h-[600px]">
                {isEditingReport ? (
                  <textarea
                    value={reportText}
                    onChange={(e) => setReportText(e.target.value)}
                    className="w-full h-[500px] bg-slate-950 text-slate-300 font-sans text-sm p-6 rounded-xl border border-indigo-500/50 outline-none resize-y"
                  />
                ) : (
                  reportText.split("\n").map((p, i) => {
                    const t = p.trim();
                    if (!t) return <br key={i} className="print:hidden" />;
                    if (t.startsWith("Spot Report"))
                      return (
                        <h1
                          key={i}
                          className="text-3xl font-black mb-6 border-b border-slate-700 pb-4 text-white print:text-black"
                        >
                          {t}
                        </h1>
                      );
                    if (
                      [
                        "Summary",
                        "Background",
                        "Preliminary Implications Assessment",
                        "RO’s Next Steps",
                      ].includes(t)
                    )
                      return (
                        <h2
                          key={i}
                          className="text-xl font-bold mt-8 mb-3 text-indigo-300 print:text-indigo-800"
                        >
                          {t}
                        </h2>
                      );
                    if (t.startsWith("Development #"))
                      return (
                        <h3
                          key={i}
                          className="text-lg font-bold mt-6 mb-2 text-slate-300 print:text-gray-800"
                        >
                          {t}
                        </h3>
                      );
                    return (
                      <p key={i} className="mb-4">
                        {t}
                      </p>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        )}

        {}
        {activeTab === "overview" && (
          <div className="space-y-8 print:hidden">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StatCard
                title="SG Disruption Score"
                value={`${data.priority_score}/10`}
                subtitle="High Risk to Q3 Arrivals"
                icon={AlertTriangle}
                colorClass="text-rose-500"
                tooltip="AI calculated overall market threat."
              />
              <StatCard
                title="Market Sentiment"
                value={data.market_sentiment}
                subtitle="Downward Pressure"
                icon={TrendingDown}
                colorClass="text-amber-500"
                tooltip="Direction of market pressure."
              />
              <StatCard
                title="Tracked Triggers"
                value={data.key_findings.length.toString()}
                subtitle="Processed today"
                icon={Activity}
                colorClass="text-indigo-500"
                tooltip="Total news signals scanned."
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 bg-gradient-to-br from-indigo-950/40 to-slate-900 border border-indigo-500/20 rounded-2xl p-6 shadow-xl">
                <h2 className="text-xl font-bold text-white mb-4 flex items-center">
                  <AlertTriangle className="w-5 h-5 text-indigo-400 mr-2" />{" "}
                  Executive Summary for Singapore
                </h2>
                <p className="text-slate-300 leading-relaxed text-lg">
                  {data.daily_summary}
                </p>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col">
                <h2 className="text-lg font-bold text-white mb-2 flex items-center">
                  Threat Trend Forecast{" "}
                  <InfoTooltip text="AI projects future threats based on momentum." />
                </h2>
                {/* FIXED RESPONSIVENESS: Hardcoded height for Recharts parent container */}
                <div className="w-full min-h-[250px] flex-grow relative mt-2">
                  <div className="absolute inset-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart
                        data={trendData}
                        margin={{ top: 5, right: 0, left: -20, bottom: 0 }}
                      >
                        <defs>
                          <linearGradient
                            id="colorScore"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="5%"
                              stopColor="#f43f5e"
                              stopOpacity={0.3}
                            />
                            <stop
                              offset="95%"
                              stopColor="#f43f5e"
                              stopOpacity={0}
                            />
                          </linearGradient>
                        </defs>
                        <XAxis
                          dataKey="date"
                          stroke="#64748b"
                          fontSize={10}
                          tickLine={false}
                          axisLine={false}
                        />
                        <YAxis
                          stroke="#64748b"
                          fontSize={10}
                          tickLine={false}
                          axisLine={false}
                          domain={[0, 10]}
                        />
                        <Area
                          type="monotone"
                          dataKey="score"
                          stroke="#f43f5e"
                          strokeWidth={3}
                          fillOpacity={1}
                          fill="url(#colorScore)"
                        />
                        <Line
                          type="monotone"
                          dataKey="forecast"
                          stroke="#818cf8"
                          strokeWidth={2}
                          strokeDasharray="5 5"
                          dot={{ r: 4, fill: "#818cf8", strokeWidth: 0 }}
                        />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {}
        {activeTab === "geo" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 print:hidden">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center">
                <Globe className="w-5 h-5 text-indigo-400 mr-2" /> Global Threat
                Radar{" "}
                <InfoTooltip text="Spikes indicate regional friction zones." />
              </h2>
              {/* FIXED RESPONSIVENESS */}
              <div className="w-full min-h-[300px] relative">
                <div className="absolute inset-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart
                      cx="50%"
                      cy="50%"
                      outerRadius="70%"
                      data={regionalThreats}
                    >
                      <PolarGrid stroke="#334155" />
                      <PolarAngleAxis
                        dataKey="region"
                        tick={{ fill: "#94a3b8", fontSize: 11 }}
                      />
                      <PolarRadiusAxis
                        angle={30}
                        domain={[0, 10]}
                        tick={false}
                        axisLine={false}
                      />
                      <Radar
                        dataKey="threat"
                        stroke="#f43f5e"
                        fill="#f43f5e"
                        fillOpacity={0.4}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 overflow-hidden flex flex-col">
              <h2 className="text-xl font-bold text-white flex items-center mb-6">
                <MapPin className="w-5 h-5 text-indigo-400 mr-2" /> Competitor
                Benchmarking
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-800 flex-grow">
                <table className="w-full text-left text-sm whitespace-nowrap min-w-max">
                  <thead className="bg-slate-950/50 text-slate-300">
                    <tr>
                      <th className="px-4 py-3">Destination</th>
                      <th className="px-4 py-3">Flight Cost</th>
                      <th className="px-4 py-3">Visa Friction</th>
                      <th className="px-4 py-3 text-right">SG Threat</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/50">
                    {benchmarkData.map((row) => (
                      <tr
                        key={row.id}
                        className={
                          row.id === 5
                            ? "bg-indigo-900/20"
                            : "hover:bg-slate-800/20"
                        }
                      >
                        <td className="px-4 py-4 font-bold text-slate-200">
                          {row.destination}{" "}
                          {row.id === 5 && (
                            <span className="ml-2 text-[10px] bg-indigo-500 text-white px-1.5 py-0.5 rounded">
                              HOME
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-4">
                          <span
                            className={`px-2 py-0.5 rounded text-[11px] font-bold uppercase ${getBadgeStyle(
                              row.flight.level
                            )}`}
                          >
                            {row.flight.level}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <span
                            className={`px-2 py-0.5 rounded text-[11px] font-bold uppercase ${getBadgeStyle(
                              row.visa.level
                            )}`}
                          >
                            {row.visa.level}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-right font-medium text-amber-400">
                          {row.threat}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {}
        {activeTab !== "reports" && activeTab !== "geo" && (
          <div className="print:hidden">
            {activeTab === "watchlist" && (
              <div className="bg-indigo-950/30 border border-indigo-500/30 rounded-2xl p-6 mb-6">
                <h2 className="text-xl font-bold text-white mb-4">
                  My Tracked Topics
                </h2>
                <div className="flex flex-wrap gap-2 mb-4">
                  {watchlist.map((tag) => (
                    <span
                      key={tag}
                      className="flex items-center gap-1.5 bg-indigo-600/20 text-indigo-300 px-3 py-1.5 rounded-lg text-sm border border-indigo-500/30"
                    >
                      {tag}{" "}
                      <button
                        onClick={() =>
                          setWatchlist((w) => w.filter((t) => t !== tag))
                        }
                        className="hover:text-white"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </span>
                  ))}
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (newWatchlistTag) {
                      setWatchlist([...watchlist, newWatchlistTag]);
                      setNewWatchlistTag("");
                    }
                  }}
                  className="flex gap-2 max-w-md"
                >
                  <input
                    type="text"
                    value={newWatchlistTag}
                    onChange={(e) => setNewWatchlistTag(e.target.value)}
                    placeholder="Add keyword..."
                    className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-sm outline-none focus:border-indigo-500 text-slate-200"
                  />
                  <button
                    type="submit"
                    className="bg-indigo-600 text-white px-4 rounded-lg text-sm font-bold"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </form>
              </div>
            )}

            <div className="bg-slate-900/80 backdrop-blur border border-slate-800 rounded-2xl p-4 mb-6 flex flex-wrap gap-4 items-center justify-between sticky top-[120px] z-20">
              <div className="flex flex-wrap gap-3 w-full sm:w-auto flex-1">
                <div className="relative flex-grow min-w-[200px]">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                  <input
                    type="text"
                    placeholder="Search keywords..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm outline-none focus:border-indigo-500 text-slate-200"
                  />
                </div>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="bg-slate-950 border border-slate-700 text-slate-300 text-sm rounded-lg px-3 py-2 outline-none"
                >
                  {[
                    "All",
                    "Aviation",
                    "Visa/Policy",
                    "Competitor Activity",
                    "Geopolitics",
                  ].map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredFindings.map((finding) => (
                <FindingCard
                  key={finding.id}
                  finding={finding}
                  globalComments={comments}
                  onAddComment={(id, text) =>
                    setComments((p) => ({
                      ...p,
                      [id]: [
                        ...(p[id] || []),
                        { user: "You", time: "Now", text },
                      ],
                    }))
                  }
                />
              ))}
            </div>
          </div>
        )}

        {}
        {isSettingsOpen && (
          <div className="fixed inset-0 z-50 flex justify-end print:hidden">
            <div
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
              onClick={() => setIsSettingsOpen(false)}
            ></div>
            <div className="relative w-full max-w-md bg-slate-900 border-l border-slate-800 h-full flex flex-col p-6 shadow-2xl">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Settings className="w-5 h-5" /> Settings
                </h3>
                <button
                  onClick={() => setIsSettingsOpen(false)}
                  className="text-slate-400"
                >
                  <X />
                </button>
              </div>
              <label className="block text-sm font-bold text-slate-300 mb-2">
                Webhook Alert URL (n8n/Make)
              </label>
              <input
                type="text"
                value={webhookUrl}
                onChange={(e) => setWebhookUrl(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 mb-4 outline-none focus:border-indigo-500"
              />
              <button
                onClick={() => setIsSettingsOpen(false)}
                className="w-full bg-indigo-600 text-white font-bold py-3 rounded-xl"
              >
                Save
              </button>
            </div>
          </div>
        )}

        {isAIPanelOpen && (
          <div className="fixed inset-0 z-[100] flex justify-end print:hidden">
            <div
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
              onClick={() => setIsAIPanelOpen(false)}
            ></div>
            <div className="relative w-full max-w-md bg-slate-900 border-l border-slate-800 flex flex-col h-full shadow-2xl">
              <div className="p-5 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Bot className="w-5 h-5 text-indigo-400" /> Gemini Analyst
                </h3>
                <button
                  onClick={() => setIsAIPanelOpen(false)}
                  className="text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-5">
                <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 text-sm text-slate-300 mb-4">
                  👋 I'm analyzing the <b>{filteredFindings.length}</b> signals
                  currently visible on your dashboard. Ask me anything.
                </div>
                {aiResponse && (
                  <div className="bg-indigo-950/30 border border-indigo-500/20 rounded-xl p-4 text-sm text-slate-300 whitespace-pre-wrap leading-relaxed">
                    {aiResponse.split("**").map((t, i) =>
                      i % 2 === 1 ? (
                        <strong key={i} className="text-white">
                          {t}
                        </strong>
                      ) : (
                        t
                      )
                    )}
                  </div>
                )}
              </div>
              <div className="p-4 bg-slate-950 border-t border-slate-800 relative">
                <input
                  type="text"
                  value={aiQuery}
                  onChange={(e) => setAiQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAskAI()}
                  placeholder="Ask about the current data..."
                  className="w-full bg-slate-900 border border-slate-800 text-slate-200 text-sm rounded-xl pl-4 pr-12 py-3 outline-none focus:border-indigo-500"
                  disabled={isAILoading}
                />
                <button
                  onClick={handleAskAI}
                  className="absolute right-6 top-6 text-indigo-400 hover:text-indigo-300 disabled:opacity-50"
                >
                  {isAILoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Send className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
