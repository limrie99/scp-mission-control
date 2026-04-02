import { useState } from "react";
import "./dashboardStyles.css";

function timeAgo(isoString) {
  if (!isoString) return "never";
  const seconds = Math.floor((Date.now() - new Date(isoString).getTime()) / 1000);
  if (seconds < 60) return `${seconds}s ago`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
}

function StatusBadge({ status }) {
  const cls = {
    active: "badge-active",
    twin: "badge-twin",
    watcher: "badge-watcher",
  }[status];

  return (
    <span className={`${cls} px-2 py-0.5 rounded text-[0.65rem] uppercase tracking-widest font-bold`}>
      {status}
    </span>
  );
}

function OrgBadge({ org }) {
  const label = { scp: "SCP", anyway: "AnyWay", both: "Both" }[org];
  return (
    <span className="text-[0.6rem] uppercase tracking-wider px-1.5 py-0.5 rounded border border-white/10 text-white/40">
      {label}
    </span>
  );
}

function SleepIndicator({ state }) {
  const icons = { awake: "◉", sleeping: "◐", deep_sleep: "○" };
  const labels = { awake: "Awake", sleeping: "Sleeping", deep_sleep: "Deep Sleep" };
  return (
    <span className="text-[0.65rem] text-white/40">
      {icons[state] || "?"} {labels[state] || state}
    </span>
  );
}

function MetricBlock({ label, value, color }) {
  return (
    <div className="text-center">
      <div className="text-[0.6rem] uppercase tracking-wider text-white/30 mb-0.5">{label}</div>
      <div className="text-sm font-bold" style={{ color, fontFamily: "'JetBrains Mono', monospace" }}>
        {value}
      </div>
    </div>
  );
}

// Invoice Boss v2 special fields
function InvoiceExtras({ data }) {
  return (
    <div className="mt-3 pt-3 border-t border-white/5">
      <div className="grid grid-cols-2 gap-2 text-[0.65rem]">
        <div className="flex justify-between">
          <span className="text-white/40">Pending Review</span>
          <span className="text-[#00ff88] font-bold">{data.pendingReview}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-white/40">Exceptions</span>
          <span className="text-[#ff4444] font-bold">{data.exceptions}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-white/40">Duplicates</span>
          <span className="text-[#ffaa00] font-bold">{data.duplicatesDetected}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-white/40">Approved Today</span>
          <span className="text-[#00ff88] font-bold">{data.approvedToday}</span>
        </div>
      </div>
      <button
        className="action-btn mt-3 w-full text-[#00ff88] border-[#00ff88]/30 hover:bg-[#00ff88]/10"
        onClick={() => window.open("/invoice-boss", "_blank")}
      >
        Open Invoice Boss
      </button>
    </div>
  );
}

// Lex legal skill buttons
function LexActions() {
  const actions = [
    { label: "Review Contract", cmd: "/legal review" },
    { label: "Generate NDA", cmd: "/legal nda" },
    { label: "Compliance Check", cmd: "/legal compliance" },
  ];

  return (
    <div className="mt-3 pt-3 border-t border-white/5 flex flex-wrap gap-2">
      {actions.map((a) => (
        <button
          key={a.cmd}
          className="action-btn text-[#f0c040] border-[#f0c040]/30 hover:bg-[#f0c040]/10"
          onClick={() => {
            console.log(a.cmd);
            // PRODUCTION: dispatch to OpenClaw gateway via WebSocket
            // ws.send(JSON.stringify({ method: "chat_send", params: { message: a.cmd } }))
          }}
        >
          {a.label}
        </button>
      ))}
    </div>
  );
}

// Crest marketing skill buttons
function CrestActions() {
  const actions = [
    { label: "Brand Audit", cmd: "/market brand" },
    { label: "SEO Audit", cmd: "/market seo" },
    { label: "Social Calendar", cmd: "/market social" },
  ];

  return (
    <div className="mt-3 pt-3 border-t border-white/5 flex flex-wrap gap-2">
      {actions.map((a) => (
        <button
          key={a.cmd}
          className="action-btn text-[#ff6b9d] border-[#ff6b9d]/30 hover:bg-[#ff6b9d]/10"
          onClick={() => {
            console.log(a.cmd);
          }}
        >
          {a.label}
        </button>
      ))}
    </div>
  );
}

// Warden special card content
function WardenExtras({ activeCount }) {
  return (
    <div className="mt-3 pt-3 border-t border-white/5">
      <button
        className="action-btn text-white border-white/30 hover:bg-white/10"
        onClick={() => {
          console.log("openclaw doctor");
          // PRODUCTION: trigger via OpenClaw gateway
        }}
      >
        Run Doctor
      </button>
    </div>
  );
}

export default function AgentCard({ agent, activeCount }) {
  const [expanded, setExpanded] = useState(false);
  const isWarden = agent.id === "warden";
  const isInvoice = agent.id === "invoice";
  const isLex = agent.id === "lex";
  const isCrest = agent.id === "crest";

  const cardClass = [
    "relative rounded-lg border p-4 cursor-pointer transition-all duration-300",
    agent.status === "active" ? "card-active" : "",
    agent.status === "twin" ? "card-twin" : "",
    agent.status === "watcher" ? "card-watcher" : "",
    isWarden ? "warden-card" : "",
    "card-enter",
  ].join(" ");

  const borderColor = agent.status === "watcher" ? "#333" : agent.color + "33";
  const bgColor = agent.status === "watcher" ? "#0d0d14" : "#0d0d18";

  return (
    <div
      className={cardClass}
      style={{
        "--agent-color": agent.color,
        borderColor,
        background: bgColor,
      }}
      onClick={() => setExpanded(!expanded)}
    >
      {/* Header row */}
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-2">
          {/* Status dot */}
          <span
            className={`w-2.5 h-2.5 rounded-full ${agent.status === "active" ? "pulse-active" : ""}`}
            style={{ color: agent.color, backgroundColor: agent.color }}
          />
          <h3
            className="text-base font-black uppercase tracking-wide"
            style={{
              color: agent.color,
              fontFamily: "'Orbitron', sans-serif",
              textShadow: agent.status === "active" ? `0 0 10px ${agent.color}40` : "none",
            }}
          >
            {agent.name}
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <OrgBadge org={agent.org} />
          <StatusBadge status={agent.status} />
        </div>
      </div>

      {/* Role subtitle */}
      <p className="text-[0.7rem] text-white/35 mb-3" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
        {agent.role}
        {isWarden && ` · Watching ${activeCount} active agents`}
      </p>

      {/* Metrics row */}
      <div className="grid grid-cols-4 gap-2 mb-3">
        <MetricBlock label="EP" value={agent.metrics.ep} color={agent.status === "watcher" ? "#555" : agent.color} />
        <MetricBlock label="ENT" value={agent.metrics.ent} color={agent.status === "watcher" ? "#555" : agent.color} />
        <MetricBlock label="FIND" value={agent.metrics.find} color={agent.status === "watcher" ? "#555" : agent.color} />
        <MetricBlock label="DS" value={agent.metrics.ds} color={agent.status === "watcher" ? "#555" : agent.color} />
      </div>

      {/* Tick + Sleep row */}
      <div className="flex justify-between items-center text-[0.65rem] text-white/30">
        <div>
          {agent.tickInterval ? (
            <>
              <span className="text-white/20">tick</span> {agent.tickInterval}
              <span className="mx-1.5">·</span>
              <span className="text-white/20">last</span> {timeAgo(agent.lastTick)}
            </>
          ) : (
            <span className="text-white/15">no tick configured</span>
          )}
        </div>
        <SleepIndicator state={agent.sleepState} />
      </div>

      {/* Per-agent toggle */}
      <div className="absolute top-3 right-3" onClick={(e) => e.stopPropagation()}>
        <button
          className="w-8 h-4 rounded-full relative transition-colors duration-200"
          style={{
            backgroundColor: agent.status !== "watcher" ? agent.color + "40" : "#333",
          }}
          onClick={() => console.log(agent.id)}
        >
          <span
            className="absolute top-0.5 w-3 h-3 rounded-full transition-transform duration-200"
            style={{
              backgroundColor: agent.status !== "watcher" ? agent.color : "#555",
              left: agent.status !== "watcher" ? "calc(100% - 14px)" : "2px",
            }}
          />
        </button>
      </div>

      {/* Special sections */}
      {isInvoice && agent.invoiceBoss && <InvoiceExtras data={agent.invoiceBoss} />}
      {isLex && <LexActions />}
      {isCrest && <CrestActions />}
      {isWarden && <WardenExtras activeCount={activeCount} />}

      {/* Expanded activity log */}
      {expanded && agent.activityLog.length > 0 && (
        <div className="log-expand mt-3 pt-3 border-t border-white/5">
          <div className="text-[0.6rem] uppercase tracking-wider text-white/25 mb-2">Recent Activity</div>
          {agent.activityLog.map((entry, i) => (
            <div key={i} className="text-[0.65rem] text-white/40 py-0.5 flex gap-2">
              <span className="text-white/15">→</span>
              {entry}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
