/**
 * Agent Fleet Data — Mock layer
 *
 * Structured for MongoDB Atlas swap later.
 * Replace fetchAgents() with a single API call to MongoDB Atlas
 * and the entire dashboard wires up automatically.
 *
 * Collections this maps to:
 * - agent_roster (static config)
 * - agent_events (event bus)
 * - agent_checkpoints (durable execution)
 */

const agents = [
  {
    id: "nexus",
    name: "Nexus",
    role: "Chief of Staff",
    org: "both",
    status: "active",
    color: "#00fff7",
    metrics: { ep: 112, ent: 632, find: 15, ds: 3 },
    tickInterval: "1m",
    lastTick: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
    sleepState: "awake",
    lastSleep: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    activityLog: [
      "Morning briefing delivered to Lauren",
      "Routed RFQ lead to Brad Twin",
      "Escalated Job #4821 delay to Lauren",
      "Consolidated 12 overnight findings",
      "Fleet health check — all nominal",
    ],
  },
  {
    id: "hades",
    name: "Hades",
    role: "SCP Ops / JobBoss",
    org: "scp",
    status: "active",
    color: "#ff4444",
    metrics: { ep: 87, ent: 410, find: 9, ds: 3 },
    tickInterval: "2m",
    lastTick: new Date(Date.now() - 4 * 60 * 1000).toISOString(),
    sleepState: "awake",
    lastSleep: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    activityLog: [
      "Job #4821 flagged — 2 days behind schedule",
      "Work center B load at 94%",
      "Queried JobBoss: 14 active jobs",
      "Schedule exception: Job #4830 missing material",
      "Bottleneck report sent to Nexus",
    ],
  },
  {
    id: "invoice",
    name: "Invoice",
    role: "AP / Finance",
    org: "scp",
    status: "active",
    color: "#00ff88",
    metrics: { ep: 64, ent: 289, find: 7, ds: 2 },
    tickInterval: "1m",
    lastTick: new Date(Date.now() - 1 * 60 * 1000).toISOString(),
    sleepState: "awake",
    lastSleep: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    activityLog: [
      "2 invoices flagged as exceptions",
      "Duplicate detected: PO #38291",
      "4 invoices approved today by Doug",
      "Routed 3 invoices to dept leads",
      "Confidence scores updated",
    ],
    // Invoice Boss v2 integration fields
    // Connected to Invoice Boss v2 Python/React backend
    // Confidence scoring, exception classification, duplicate detection
    // No auto-approval — all invoices require human sign-off
    // Doug is final payment approver, Stacy is intake/processing
    invoiceBoss: {
      pendingReview: 6,
      exceptions: 2,
      duplicatesDetected: 1,
      approvedToday: 4,
    },
  },
  {
    id: "timekeeper",
    name: "Timekeeper",
    role: "PM / Hours Tracking",
    org: "scp",
    status: "active",
    color: "#ffaa00",
    metrics: { ep: 48, ent: 195, find: 5, ds: 2 },
    tickInterval: "5m",
    lastTick: new Date(Date.now() - 3 * 60 * 1000).toISOString(),
    sleepState: "awake",
    lastSleep: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    activityLog: [
      "CV pipeline: 12 detections today",
      "Matched 10/12 to active jobs",
      "2 unmatched hours flagged for review",
      "Project assignment updated",
      "Discrepancy: Job #4815 +2h over estimate",
    ],
  },
  {
    id: "loki",
    name: "Loki",
    role: "AnyWay Ops",
    org: "anyway",
    status: "active",
    color: "#aa44ff",
    metrics: { ep: 34, ent: 178, find: 4, ds: 2 },
    tickInterval: "3m",
    lastTick: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    sleepState: "awake",
    lastSleep: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    activityLog: [
      "Client onboarding: 2 new projects queued",
      "SOW drafted for review",
      "Deployment status: all services green",
      "Billable hours this week: 32",
      "Surfaced 1 overdue deliverable",
    ],
  },
  {
    id: "scrapy",
    name: "Scrapy",
    role: "Research",
    org: "both",
    status: "active",
    color: "#44ffaa",
    metrics: { ep: 56, ent: 342, find: 11, ds: 3 },
    tickInterval: "5m",
    lastTick: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
    sleepState: "awake",
    lastSleep: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    activityLog: [
      "NWA competitor pricing updated",
      "3 new supplier leads found",
      "Content brief sent to Ivan",
      "Market trend: aluminum pricing +4%",
      "Ahrefs keyword report refreshed",
    ],
  },
  {
    id: "lex",
    name: "Lex",
    role: "Legal / Contracts",
    org: "both",
    status: "active",
    color: "#f0c040",
    metrics: { ep: 22, ent: 98, find: 3, ds: 1 },
    tickInterval: "5m",
    lastTick: new Date(Date.now() - 6 * 60 * 1000).toISOString(),
    sleepState: "awake",
    lastSleep: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    activityLog: [
      "Vendor contract expires in 14 days — flagged",
      "NDA generated for AnyWay client",
      "Compliance check: GDPR gaps in privacy policy",
      "Contract review: 3 risk clauses identified",
      "Report PDF generated for Lauren",
    ],
  },
  {
    id: "warden",
    name: "Warden",
    role: "Agent Health Monitor",
    org: "both",
    status: "active",
    color: "#ffffff",
    metrics: { ep: 200, ent: 50, find: 2, ds: 3 },
    tickInterval: "30s",
    lastTick: new Date(Date.now() - 30 * 1000).toISOString(),
    sleepState: "awake",
    lastSleep: null,
    activityLog: [
      "All 8 active agents reporting nominal",
      "Timekeeper tick delayed 45s — recovered",
      "Deep sleep cycle completed for fleet",
      "Checkpoint audit: 0 orphaned",
      "Fleet uptime: 99.7% this week",
    ],
  },
  {
    id: "crest",
    name: "Crest",
    role: "Marketing",
    org: "both",
    status: "twin",
    color: "#ff6b9d",
    metrics: { ep: 8, ent: 45, find: 2, ds: 0 },
    tickInterval: "10m",
    lastTick: new Date(Date.now() - 12 * 60 * 1000).toISOString(),
    sleepState: "awake",
    lastSleep: null,
    activityLog: [
      "Observed: LinkedIn post +340% engagement",
      "Drafted 2 social posts for Ivan",
      "Competitor campaign tracked",
      "Campaign idea surfaced for Lauren",
      "Shadowing marketing workflow",
    ],
  },
  {
    id: "brad",
    name: "Brad Twin",
    role: "Sales",
    org: "scp",
    status: "twin",
    color: "#4488ff",
    metrics: { ep: 6, ent: 32, find: 3, ds: 0 },
    tickInterval: "10m",
    lastTick: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    sleepState: "awake",
    lastSleep: null,
    activityLog: [
      "3 new RFQ leads logged",
      "Competitor quote comparison drafted",
      "Follow-up reminder: ABC Metals",
      "Shadowing Brad's email patterns",
      "Lead scoring model learning",
    ],
  },
  {
    id: "ivan",
    name: "Ivan",
    role: "Content",
    org: "both",
    status: "twin",
    color: "#ff8844",
    metrics: { ep: 10, ent: 58, find: 1, ds: 0 },
    tickInterval: "10m",
    lastTick: new Date(Date.now() - 8 * 60 * 1000).toISOString(),
    sleepState: "awake",
    lastSleep: null,
    activityLog: [
      "4 social posts drafted (pending approval)",
      "Blog outline: SCP capability overview",
      "Content brief received from Scrapy",
      "Tone analysis: SCP vs AnyWay brand voice",
      "Shadowing content pipeline",
    ],
  },
  {
    id: "forge",
    name: "Forge",
    role: "Production / Shop Floor",
    org: "scp",
    status: "watcher",
    color: "#888888",
    metrics: { ep: 0, ent: 0, find: 0, ds: 0 },
    tickInterval: null,
    lastTick: null,
    sleepState: "deep_sleep",
    lastSleep: null,
    activityLog: [],
  },
  {
    id: "iris",
    name: "Iris",
    role: "HR / People",
    org: "scp",
    status: "watcher",
    color: "#888888",
    metrics: { ep: 0, ent: 0, find: 0, ds: 0 },
    tickInterval: null,
    lastTick: null,
    sleepState: "deep_sleep",
    lastSleep: null,
    activityLog: [],
  },
  {
    id: "ledger",
    name: "Ledger",
    role: "Job Costing / Quoting",
    org: "scp",
    status: "watcher",
    color: "#888888",
    metrics: { ep: 0, ent: 0, find: 0, ds: 0 },
    tickInterval: null,
    lastTick: null,
    sleepState: "deep_sleep",
    lastSleep: null,
    activityLog: [],
  },
  {
    id: "sage",
    name: "Sage",
    role: "Finance / Reporting",
    org: "scp",
    status: "watcher",
    color: "#888888",
    metrics: { ep: 0, ent: 0, find: 0, ds: 0 },
    tickInterval: null,
    lastTick: null,
    sleepState: "deep_sleep",
    lastSleep: null,
    activityLog: [],
  },
  {
    id: "relay",
    name: "Relay",
    role: "Client Comms",
    org: "anyway",
    status: "watcher",
    color: "#888888",
    metrics: { ep: 0, ent: 0, find: 0, ds: 0 },
    tickInterval: null,
    lastTick: null,
    sleepState: "deep_sleep",
    lastSleep: null,
    activityLog: [],
  },
  {
    id: "pixel",
    name: "Pixel",
    role: "Design / Creative",
    org: "anyway",
    status: "watcher",
    color: "#888888",
    metrics: { ep: 0, ent: 0, find: 0, ds: 0 },
    tickInterval: null,
    lastTick: null,
    sleepState: "deep_sleep",
    lastSleep: null,
    activityLog: [],
  },
  {
    id: "scout",
    name: "Scout",
    role: "Recruiting",
    org: "both",
    status: "watcher",
    color: "#888888",
    metrics: { ep: 0, ent: 0, find: 0, ds: 0 },
    tickInterval: null,
    lastTick: null,
    sleepState: "deep_sleep",
    lastSleep: null,
    activityLog: [],
  },
];

/**
 * Fetch agent data.
 *
 * MOCK: Returns static data.
 * PRODUCTION: Replace with single MongoDB Atlas API call:
 *   const res = await fetch('/api/agents');
 *   return res.json();
 */
export function fetchAgents() {
  return Promise.resolve(agents);
}

/**
 * Fetch single agent by ID.
 */
export function fetchAgent(id) {
  return Promise.resolve(agents.find((a) => a.id === id) || null);
}

/**
 * Get fleet summary stats for bottom bar.
 */
export function getFleetStats(agentList) {
  const active = agentList.filter((a) => a.status === "active");
  const totalFindings = agentList.reduce((sum, a) => sum + a.metrics.find, 0);
  const totalConsolidated = agentList.reduce((sum, a) => sum + a.metrics.ds, 0);
  const lastDeepSleep = active
    .filter((a) => a.lastSleep)
    .map((a) => new Date(a.lastSleep))
    .sort((a, b) => b - a)[0];

  return {
    totalFindings,
    totalConsolidated,
    lastDeepSleep: lastDeepSleep ? lastDeepSleep.toISOString() : null,
    activeCount: active.length,
    wardenStatus: agentList.find((a) => a.id === "warden")?.sleepState || "unknown",
  };
}

export default agents;
