import { useState, useEffect } from "react";
import AgentCard from "./AgentCard";
import { fetchAgents, getFleetStats } from "./agentData";
import "./dashboardStyles.css";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "scp", label: "SCP" },
  { key: "anyway", label: "AnyWay" },
  { key: "active", label: "Active" },
  { key: "twin", label: "Twin" },
  { key: "watcher", label: "Watching" },
];

function LiveClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const h = String(time.getHours()).padStart(2, "0");
  const m = String(time.getMinutes()).padStart(2, "0");
  const s = String(time.getSeconds()).padStart(2, "0");

  return (
    <span className="font-mono text-lg tracking-wider text-white/70">
      {h}<span className="clock-separator">:</span>{m}<span className="clock-separator">:</span>{s}
    </span>
  );
}

function HealthIndicator({ stats }) {
  const healthy = stats.wardenStatus === "awake";
  return (
    <div className="flex items-center gap-2">
      <span
        className={`w-2.5 h-2.5 rounded-full ${healthy ? "pulse-active" : ""}`}
        style={{
          backgroundColor: healthy ? "#00ff88" : "#ff4444",
          color: healthy ? "#00ff88" : "#ff4444",
        }}
      />
      <span className="text-[0.7rem] uppercase tracking-wider" style={{ color: healthy ? "#00ff88" : "#ff4444" }}>
        {healthy ? "Nominal" : "Alert"}
      </span>
    </div>
  );
}

function timeAgoShort(isoString) {
  if (!isoString) return "—";
  const seconds = Math.floor((Date.now() - new Date(isoString).getTime()) / 1000);
  if (seconds < 60) return `${seconds}s`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h`;
  return `${Math.floor(seconds / 86400)}d`;
}

export default function AgentDashboard() {
  const [agents, setAgents] = useState([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetchAgents().then(setAgents);
  }, []);

  const stats = getFleetStats(agents);

  // Filter logic — Warden always visible
  const filtered = agents.filter((a) => {
    if (a.id === "warden") return true;
    switch (filter) {
      case "scp": return a.org === "scp" || a.org === "both";
      case "anyway": return a.org === "anyway" || a.org === "both";
      case "active": return a.status === "active";
      case "twin": return a.status === "twin";
      case "watcher": return a.status === "watcher";
      default: return true;
    }
  });

  // Separate warden to render at bottom
  const warden = filtered.find((a) => a.id === "warden");
  const others = filtered.filter((a) => a.id !== "warden");

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#0a0a0f" }}>
      {/* Scanline overlay */}
      <div className="scanline-overlay" />

      {/* ===== TOP BAR ===== */}
      <header className="sticky top-0 z-40 border-b border-white/5 px-4 py-3 flex items-center justify-between"
        style={{ background: "rgba(10, 10, 15, 0.95)", backdropFilter: "blur(12px)" }}
      >
        <div className="flex items-center gap-4">
          <h1
            className="text-sm md:text-lg font-black uppercase tracking-[0.2em] text-[#00fff7]"
            style={{ fontFamily: "'Orbitron', sans-serif", textShadow: "0 0 20px #00fff740" }}
          >
            OpenClaw Mission Control
          </h1>
        </div>
        <div className="flex items-center gap-6">
          <HealthIndicator stats={stats} />
          <LiveClock />
        </div>
      </header>

      {/* ===== FILTER TABS ===== */}
      <nav className="px-4 py-3 flex gap-2 flex-wrap border-b border-white/5">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            className={`filter-tab ${filter === f.key ? "filter-tab-active" : ""}`}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
        <div className="ml-auto text-[0.65rem] text-white/20 font-mono self-center">
          {filtered.length} agents
        </div>
      </nav>

      {/* ===== AGENT GRID ===== */}
      <main className="flex-1 px-4 py-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {others.map((agent) => (
            <AgentCard key={agent.id} agent={agent} activeCount={stats.activeCount} />
          ))}
          {warden && (
            <AgentCard agent={warden} activeCount={stats.activeCount} />
          )}
        </div>
      </main>

      {/* ===== BOTTOM BAR ===== */}
      <footer
        className="sticky bottom-0 z-40 border-t border-white/5 px-4 py-2.5 flex items-center justify-between flex-wrap gap-2"
        style={{ background: "rgba(10, 10, 15, 0.95)", backdropFilter: "blur(12px)" }}
      >
        <div className="flex items-center gap-6 text-[0.65rem] font-mono">
          <div>
            <span className="text-white/25 uppercase tracking-wider">Findings</span>{" "}
            <span className="text-[#00fff7] font-bold">{stats.totalFindings}</span>
          </div>
          <div>
            <span className="text-white/25 uppercase tracking-wider">Consolidated</span>{" "}
            <span className="text-[#aa44ff] font-bold">{stats.totalConsolidated}</span>
          </div>
          <div>
            <span className="text-white/25 uppercase tracking-wider">Last Deep Sleep</span>{" "}
            <span className="text-white/50">{timeAgoShort(stats.lastDeepSleep)} ago</span>
          </div>
        </div>
        <div className="flex items-center gap-2 text-[0.65rem]">
          <span
            className={`w-2 h-2 rounded-full ${stats.wardenStatus === "awake" ? "pulse-active" : ""}`}
            style={{
              backgroundColor: stats.wardenStatus === "awake" ? "#00ff88" : "#ff4444",
              color: stats.wardenStatus === "awake" ? "#00ff88" : "#ff4444",
            }}
          />
          <span className="text-white/30 uppercase tracking-wider">Warden</span>
          <span style={{ color: stats.wardenStatus === "awake" ? "#00ff88" : "#ff4444" }}>
            {stats.wardenStatus}
          </span>
        </div>
      </footer>
    </div>
  );
}
