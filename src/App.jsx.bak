import { useState, useEffect, useRef } from "react";

// ─── Design tokens (matching AC Request Updater / Team Hub) ──────────────────
const SC = {
  purple:      "#6559FF",
  purpleHover: "#5449ee",
  purpleDim:   "#B2ACFF",
  purpleTint:  "rgba(101,89,255,0.15)",
  purpleTint2: "rgba(101,89,255,0.08)",
  blue:        "#00D1FF",
  blueTint:    "rgba(0,209,255,0.12)",
  teal:        "#00B4D8",
  charcoal:    "#1F2533",
  charcoalMid: "#2A3244",
  charcoalLow: "#323D52",
  surface:     "#242D3E",
  border:      "rgba(255,255,255,0.08)",
  borderHover: "rgba(255,255,255,0.14)",
  textPrimary: "#F0F2F5",
  textSecond:  "#8B95A8",
  textMuted:   "#5A6475",
  green:       "#00C853",
  greenTint:   "rgba(0,200,83,0.15)",
  amber:       "#FFB300",
  amberTint:   "rgba(255,179,0,0.15)",
  red:         "#FF4444",
  redTint:     "rgba(255,68,68,0.15)",
};

// ─── People ──────────────────────────────────────────────────────────────────
const PEOPLE = [
  { key: "ben.edwards",    name: "Ben Edwards",          initials: "BE", team: "CSE",   colour: "#6559FF" },
  { key: "leo.furlan",     name: "Léo Furlan",           initials: "LF", team: "CSE",   colour: "#00D1FF" },
  { key: "jf.pypops",      name: "Jean-François Pypops", initials: "JF", team: "CSE",   colour: "#00C853" },
  { key: "edwin.davidian", name: "Edwin Davidian",       initials: "ED", team: "Mgmt",  colour: "#FFB300" },
  { key: "sales.ae",       name: "Account Executive",    initials: "AE", team: "Sales", colour: "#FF7043" },
  { key: "csm.owner",      name: "CSM Owner",            initials: "CS", team: "CSM",   colour: "#AB47BC" },
  { key: "johnny.ta",      name: "Johnny (TA)",          initials: "JT", team: "TA",    colour: "#26A69A" },
  { key: "customer",       name: "Customer",             initials: "CX", team: "Ext",   colour: "#78909C" },
];

// ─── Stage definitions ────────────────────────────────────────────────────────
const STAGES = [
  {
    key: "opportunity",
    label: "Opportunity",
    shortLabel: "Opp",
    colour: "#78909C",
    icon: "💼",
    description: "Sales discovery — deal in pipeline, CS&I flagged for awareness",
    taskTemplates: [
      { title: "AE discovery call completed",        owner: "sales.ae",       durationDays: 1, required: true },
      { title: "Qualifying criteria check",          owner: "sales.ae",       durationDays: 1, required: true },
      { title: "Pre-sale scoping call (if flagged)", owner: "johnny.ta",      durationDays: 3, required: false },
      { title: "CS&I involvement decision",          owner: "edwin.davidian", durationDays: 1, required: true },
    ],
  },
  {
    key: "requirements",
    label: "Requirements Gathering",
    shortLabel: "Req",
    colour: "#42A5F5",
    icon: "📋",
    description: "Scoping sessions — capture integration needs, business units, go-live targets",
    taskTemplates: [
      { title: "Kickoff / introductory call",        owner: "sales.ae",       durationDays: 2,  required: true },
      { title: "Requirements scoping session",       owner: "ben.edwards",    durationDays: 3,  required: true },
      { title: "Integration requirements review",    owner: "johnny.ta",      durationDays: 3,  required: false },
      { title: "T-shirt size agreed",                owner: "edwin.davidian", durationDays: 1,  required: true },
      { title: "Scope document issued to customer",  owner: "ben.edwards",    durationDays: 2,  required: true },
      { title: "Customer scope sign-off",            owner: "customer",       durationDays: 5,  required: true },
    ],
  },
  {
    key: "technical-review",
    label: "Technical Review",
    shortLabel: "Tech",
    colour: "#AB47BC",
    icon: "🔬",
    description: "CSE solution design, integration architecture, feasibility validation",
    taskTemplates: [
      { title: "Solution design document",           owner: "ben.edwards",    durationDays: 5,  required: true },
      { title: "API / integration feasibility",      owner: "johnny.ta",      durationDays: 3,  required: false },
      { title: "Internal technical review",          owner: "edwin.davidian", durationDays: 2,  required: true },
      { title: "Solution approval — customer",       owner: "customer",       durationDays: 5,  required: true },
    ],
  },
  {
    key: "onboarding",
    label: "Onboarding",
    shortLabel: "Onb",
    colour: "#FF7043",
    icon: "🚀",
    description: "COM-led platform onboarding — templates, users, training, adoption",
    taskTemplates: [
      { title: "Onboarding project plan issued",     owner: "csm.owner",      durationDays: 2,  required: true },
      { title: "Admin training session",             owner: "csm.owner",      durationDays: 3,  required: true },
      { title: "Template library build",             owner: "csm.owner",      durationDays: 7,  required: true },
      { title: "End-user rollout session",           owner: "csm.owner",      durationDays: 5,  required: true },
      { title: "Adoption check-in call",             owner: "csm.owner",      durationDays: 7,  required: true },
      { title: "Onboarding complete sign-off",       owner: "customer",       durationDays: 3,  required: true },
    ],
  },
  {
    key: "solution-delivery",
    label: "Solution Delivery",
    shortLabel: "Del",
    colour: "#6559FF",
    icon: "⚙️",
    description: "CSE integration build, PoC, testing, iteration — technically scoped work",
    taskTemplates: [
      { title: "PoC development",                    owner: "ben.edwards",    durationDays: 10, required: true },
      { title: "Internal testing (CSE)",             owner: "ben.edwards",    durationDays: 5,  required: true },
      { title: "Customer UAT session",               owner: "customer",       durationDays: 7,  required: true },
      { title: "Iteration / bug fix cycle",          owner: "ben.edwards",    durationDays: 5,  required: false },
      { title: "Final testing sign-off",             owner: "ben.edwards",    durationDays: 2,  required: true },
      { title: "Handover documentation",             owner: "ben.edwards",    durationDays: 3,  required: true },
    ],
  },
  {
    key: "go-live",
    label: "Go-Live / Handover",
    shortLabel: "Live",
    colour: "#00C853",
    icon: "🎯",
    description: "Production deployment, hypercare period, CSE → CSM handover",
    taskTemplates: [
      { title: "Production deployment",              owner: "ben.edwards",    durationDays: 1,  required: true },
      { title: "Hypercare support window",           owner: "ben.edwards",    durationDays: 7,  required: true },
      { title: "CSE → CSM handover call",            owner: "csm.owner",      durationDays: 2,  required: true },
      { title: "CSM handover pack reviewed",         owner: "csm.owner",      durationDays: 3,  required: true },
      { title: "Customer go-live confirmation",      owner: "customer",       durationDays: 2,  required: true },
    ],
  },
  {
    key: "csm-ongoing",
    label: "Ongoing (CSM)",
    shortLabel: "CSM",
    colour: "#00B4D8",
    icon: "📊",
    description: "CSM-managed ongoing engagement — QBRs, adoption, renewals",
    taskTemplates: [
      { title: "30-day adoption review",             owner: "csm.owner",      durationDays: 30, required: true },
      { title: "First QBR",                          owner: "csm.owner",      durationDays: 60, required: true },
      { title: "Renewal assessment",                 owner: "csm.owner",      durationDays: 90, required: false },
    ],
  },
];

const STAGE_KEYS = STAGES.map(s => s.key);

const BLANK_ENGAGEMENT = {
  id: null,
  customer: "",
  csId: "",
  arr: "",
  region: "EMEA",
  tshirt: "Standard",
  ae: "sales.ae",
  csm: "csm.owner",
  cse: "ben.edwards",
  currentStage: "opportunity",
  ragStatus: "Green",
  createdAt: null,
  notes: "",
  stageTasks: {},  // { stageKey: [task, ...] }
};

function todayIso() { return new Date().toISOString().slice(0, 10); }
function addDays(iso, n) {
  const d = new Date(iso); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10);
}
function workingDayAdd(iso, n) {
  let d = new Date(iso); let added = 0;
  while (added < n) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0 && d.getDay() !== 6) added++; }
  return d.toISOString().slice(0, 10);
}
function diffDays(a, b) { return Math.round((new Date(b) - new Date(a)) / 86400000); }
function fmtDate(iso) { if (!iso) return "—"; return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short" }); }
function fmtDateShort(iso) { if (!iso) return ""; return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "2-digit" }); }

function buildDefaultTasks(stageKey, startDate) {
  const stage = STAGES.find(s => s.key === stageKey);
  if (!stage) return [];
  let cursor = startDate || todayIso();
  return stage.taskTemplates.map((t, i) => {
    const task = {
      id: stageKey + "-" + i,
      title: t.title,
      owner: t.owner,
      startDate: cursor,
      endDate: workingDayAdd(cursor, t.durationDays),
      required: t.required,
      done: false,
      notes: "",
    };
    cursor = workingDayAdd(task.endDate, 1);
    return task;
  });
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=Noto+Sans:wght@400;500;600&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
body{background:#1F2533;color:#F0F2F5;font-family:'Noto Sans',sans-serif;font-size:14px}
::-webkit-scrollbar{width:5px;height:5px}
::-webkit-scrollbar-track{background:transparent}
::-webkit-scrollbar-thumb{background:rgba(255,255,255,0.1);border-radius:99px}
.app{min-height:100vh;background:#1F2533}
.header{background:linear-gradient(135deg,#2A3244 0%,#1F2533 100%);border-bottom:1px solid rgba(255,255,255,.08);padding:18px 28px 14px;position:relative;overflow:hidden}
.header::before{content:'';position:absolute;top:-50px;right:-50px;width:180px;height:180px;background:radial-gradient(circle,rgba(101,89,255,.1) 0%,transparent 70%);pointer-events:none}
.sc-mark{width:28px;height:28px;border-radius:7px;background:#6559FF;display:flex;align-items:center;justify-content:center;font-family:'Poppins',sans-serif;font-weight:700;font-size:13px;color:white;flex-shrink:0}
.body{padding:20px 28px 48px}
.sc-label{font-size:10px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#5A6475}
.card{background:#242D3E;border:1px solid rgba(255,255,255,.08);border-radius:14px;overflow:hidden}
.card-head{padding:12px 18px;background:#2A3244;border-bottom:1px solid rgba(255,255,255,.08);display:flex;align-items:center;justify-content:space-between}
.pill{display:inline-flex;align-items:center;gap:5px;padding:3px 10px;border-radius:999px;font-size:11px;font-weight:600}
.pill-purple{background:rgba(101,89,255,.15);color:#B2ACFF}
.pill-green{background:rgba(0,200,83,.15);color:#00C853}
.pill-amber{background:rgba(255,179,0,.15);color:#FFB300}
.pill-red{background:rgba(255,68,68,.15);color:#FF4444}
.pill-muted{background:rgba(255,255,255,.06);color:#8B95A8}
.pill-blue{background:rgba(0,209,255,.12);color:#00D1FF}
.btn{border:none;border-radius:10px;font-family:'Noto Sans',sans-serif;font-size:13px;cursor:pointer;transition:.15s;padding:9px 16px}
.btn-primary{background:#6559FF;color:white;font-weight:600}
.btn-primary:hover{background:#5449ee}
.btn-primary:disabled{background:#323D52;color:#5A6475;cursor:not-allowed}
.btn-ghost{background:transparent;color:#8B95A8;border:1px solid rgba(255,255,255,.08)}
.btn-ghost:hover{border-color:rgba(255,255,255,.14);color:#F0F2F5}
.btn-success{background:rgba(0,200,83,.15);color:#00C853;border:1px solid rgba(0,200,83,.3);font-weight:600}
.btn-success:hover{background:rgba(0,200,83,.22)}
.btn-danger{background:rgba(255,68,68,.1);color:#FF4444;border:1px solid rgba(255,68,68,.25)}
.btn-danger:hover{background:rgba(255,68,68,.18)}
.btn-sm{background:rgba(101,89,255,.08);color:#B2ACFF;border:1px solid rgba(101,89,255,.15);border-radius:6px;padding:3px 9px;font-size:11px;cursor:pointer}
.btn-icon{background:transparent;border:none;color:#5A6475;cursor:pointer;font-size:13px;padding:3px 6px;border-radius:4px}
.btn-icon:hover{color:#FF4444}
.sc-input{width:100%;background:#2A3244;color:#F0F2F5;border:1px solid rgba(255,255,255,.08);border-radius:8px;padding:8px 12px;font-size:13px;font-family:'Noto Sans',sans-serif;outline:none;transition:.15s}
.sc-input:focus{border-color:#6559FF}
.sc-textarea{width:100%;background:#2A3244;color:#F0F2F5;border:1px solid rgba(255,255,255,.08);border-radius:8px;padding:8px 12px;font-size:12px;font-family:'Noto Sans',sans-serif;outline:none;resize:vertical;min-height:60px;transition:.15s}
.sc-textarea:focus{border-color:#6559FF}
.sc-select{width:100%;background:#2A3244;color:#F0F2F5;border:1px solid rgba(255,255,255,.08);border-radius:8px;padding:8px 12px;font-size:13px;cursor:pointer;outline:none}
.sc-select:focus{border-color:#6559FF}
.tab{padding:8px 16px;font-size:13px;cursor:pointer;border-bottom:2px solid transparent;color:#8B95A8;transition:.15s;background:none;border-top:none;border-left:none;border-right:none}
.tab.active{color:#B2ACFF;border-bottom-color:#6559FF;font-weight:600}
.tab:hover:not(.active){color:#F0F2F5}
.row{display:flex;align-items:center;padding:11px 18px;gap:12px;border-bottom:1px solid rgba(255,255,255,.08);transition:.1s;cursor:pointer}
.row:last-child{border-bottom:none}
.row:hover{background:rgba(101,89,255,.06)}
.avatar{width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-family:'Poppins',sans-serif;font-weight:700;font-size:10px;flex-shrink:0}
.stage-dot{width:10px;height:10px;border-radius:50%;flex-shrink:0}
.thinking{display:flex;gap:4px;align-items:center}
.thinking span{width:6px;height:6px;border-radius:50%;background:#6559FF;animation:pulse 1.2s ease-in-out infinite}
.thinking span:nth-child(2){animation-delay:.2s}
.thinking span:nth-child(3){animation-delay:.4s}
@keyframes pulse{0%,100%{opacity:.3;transform:scale(.8)}50%{opacity:1;transform:scale(1)}}
.task-row{display:grid;grid-template-columns:20px 1fr 120px 100px 100px 90px 32px;gap:8px;padding:10px 16px;align-items:center;border-bottom:1px solid rgba(255,255,255,.06);transition:background .1s}
.task-row:last-child{border-bottom:none}
.task-row:hover{background:rgba(101,89,255,.04)}
.task-row.done-row{opacity:.55}
.gantt-wrap{overflow-x:auto;overflow-y:visible}
.stage-pipeline{display:flex;gap:0;margin-bottom:20px;border-radius:12px;overflow:hidden}
.stage-pip-item{flex:1;padding:10px 14px;display:flex;flex-direction:column;gap:4px;cursor:pointer;transition:.15s;border-right:1px solid rgba(255,255,255,.06);position:relative}
.stage-pip-item:last-child{border-right:none}
.stage-pip-item.active-stage{background:rgba(101,89,255,.12)!important}
.stage-pip-item:hover{filter:brightness(1.1)}
.badge-dot{width:7px;height:7px;border-radius:50%;flex-shrink:0;display:inline-block;margin-right:4px}
`;

// ─── Derived helpers ──────────────────────────────────────────────────────────
function stageProgress(tasks) {
  if (!tasks || tasks.length === 0) return null;
  const done = tasks.filter(t => t.done).length;
  return { done, total: tasks.length, pct: Math.round((done / tasks.length) * 100) };
}

function ragColour(r) {
  if (r === "Red") return SC.red;
  if (r === "Amber") return SC.amber;
  return SC.green;
}

function personByKey(k) { return PEOPLE.find(p => p.key === k) || { name: k, initials: "?", colour: "#5A6475" }; }

function Avatar({ personKey, size = 26 }) {
  const p = personByKey(personKey);
  return (
    <div className="avatar" style={{ background: p.colour + "28", color: p.colour, width: size, height: size, fontSize: size * 0.37 }} title={p.name}>
      {p.initials}
    </div>
  );
}

function RAGSelect({ value, onChange }) {
  return (
    <select className="sc-select" value={value} onChange={e => onChange(e.target.value)} style={{ width: 130 }}>
      <option value="Green">🟢 On Track</option>
      <option value="Amber">🟠 At Risk</option>
      <option value="Red">🔴 Off Track</option>
    </select>
  );
}

// ─── Gantt chart ──────────────────────────────────────────────────────────────
function GanttChart({ engagement }) {
  const allTasks = [];
  STAGE_KEYS.forEach(sk => {
    const tasks = engagement.stageTasks[sk] || [];
    tasks.forEach(t => allTasks.push({ ...t, stageKey: sk }));
  });
  if (allTasks.length === 0) return <p style={{ fontSize: 13, color: SC.textMuted, padding: "16px 0" }}>No tasks defined yet. Add tasks to stages below.</p>;

  const allDates = allTasks.flatMap(t => [t.startDate, t.endDate]).filter(Boolean).sort();
  const minDate = new Date(allDates[0]);
  const maxDate = new Date(allDates[allDates.length - 1]);
  maxDate.setDate(maxDate.getDate() + 3);
  minDate.setDate(minDate.getDate() - 2);
  const totalDays = diffDays(minDate.toISOString().slice(0, 10), maxDate.toISOString().slice(0, 10));

  const ROW_H = 28;
  const LABEL_W = 160;
  const CHART_W = Math.max(totalDays * 12, 600);
  const SVG_W = LABEL_W + CHART_W + 20;
  const SVG_H = allTasks.length * ROW_H + 40;

  function xPos(isoDate) {
    const d = diffDays(minDate.toISOString().slice(0, 10), isoDate);
    return LABEL_W + (d / totalDays) * CHART_W;
  }

  // Month markers
  const months = [];
  const cur = new Date(minDate);
  while (cur <= maxDate) {
    months.push({ label: cur.toLocaleDateString("en-GB", { month: "short", year: "2-digit" }), x: xPos(cur.toISOString().slice(0, 10)) });
    cur.setMonth(cur.getMonth() + 1);
    cur.setDate(1);
  }

  // Today line
  const todayX = xPos(todayIso());
  const showToday = todayX > LABEL_W && todayX < LABEL_W + CHART_W;

  return (
    <div className="gantt-wrap">
      <svg width={SVG_W} height={SVG_H} style={{ display: "block", fontFamily: "'Noto Sans', sans-serif" }}>
        {/* Background rows */}
        {allTasks.map((t, i) => (
          <rect key={i} x={0} y={i * ROW_H + 20} width={SVG_W} height={ROW_H} fill={i % 2 === 0 ? "#242D3E" : "#2A3244"} />
        ))}

        {/* Month lines */}
        {months.map((m, i) => (
          <g key={i}>
            <line x1={m.x} y1={0} x2={m.x} y2={SVG_H} stroke="rgba(255,255,255,0.06)" strokeWidth={1} />
            <text x={m.x + 4} y={14} fill={SC.textMuted} fontSize={9}>{m.label}</text>
          </g>
        ))}

        {/* Today line */}
        {showToday && (
          <g>
            <line x1={todayX} y1={0} x2={todayX} y2={SVG_H} stroke={SC.amber} strokeWidth={1.5} strokeDasharray="4 3" />
            <text x={todayX + 3} y={14} fill={SC.amber} fontSize={9} fontWeight={600}>Today</text>
          </g>
        )}

        {/* Task bars */}
        {allTasks.map((t, i) => {
          const stage = STAGES.find(s => s.key === t.stageKey);
          const colour = stage?.colour || SC.purple;
          const x1 = xPos(t.startDate || todayIso());
          const x2 = xPos(t.endDate || addDays(t.startDate || todayIso(), 1));
          const barW = Math.max(x2 - x1, 6);
          const y = i * ROW_H + 20 + 4;
          const barH = ROW_H - 8;

          return (
            <g key={i}>
              {/* Label */}
              <text x={LABEL_W - 6} y={y + barH / 2 + 4} fill={t.done ? SC.textMuted : SC.textSecond} fontSize={10} textAnchor="end" dominantBaseline="middle">
                {t.title.length > 22 ? t.title.slice(0, 20) + "…" : t.title}
              </text>
              {/* Bar */}
              <rect x={x1} y={y} width={barW} height={barH} rx={3} fill={t.done ? colour + "44" : colour + "88"} />
              {t.done && (
                <rect x={x1} y={y} width={barW} height={barH} rx={3} fill={colour} opacity={0.25} />
              )}
              {/* Stage colour left edge */}
              <rect x={x1} y={y} width={3} height={barH} rx={1} fill={colour} />
              {/* Done check */}
              {t.done && (
                <text x={x1 + barW / 2} y={y + barH / 2 + 1} textAnchor="middle" dominantBaseline="middle" fill={colour} fontSize={9} fontWeight={700}>✓</text>
              )}
            </g>
          );
        })}

        {/* Stage group labels on left */}
        {(() => {
          const groups = [];
          let lastStage = null, startI = 0;
          allTasks.forEach((t, i) => {
            if (t.stageKey !== lastStage) {
              if (lastStage !== null) groups.push({ stageKey: lastStage, startI, endI: i - 1 });
              lastStage = t.stageKey; startI = i;
            }
          });
          if (lastStage) groups.push({ stageKey: lastStage, startI, endI: allTasks.length - 1 });
          return groups.map(g => {
            const stage = STAGES.find(s => s.key === g.stageKey);
            const y1 = g.startI * ROW_H + 20;
            const y2 = (g.endI + 1) * ROW_H + 20;
            return (
              <g key={g.stageKey}>
                <rect x={0} y={y1} width={4} height={y2 - y1} fill={stage?.colour || SC.purple} rx={1} />
              </g>
            );
          });
        })()}
      </svg>
    </div>
  );
}

// ─── Stage task editor ────────────────────────────────────────────────────────
function StageTaskPanel({ engagement, stageKey, onChange }) {
  const stage = STAGES.find(s => s.key === stageKey);
  const tasks = engagement.stageTasks[stageKey] || [];

  function updateTask(i, field, val) {
    const updated = tasks.map((t, j) => j === i ? { ...t, [field]: val } : t);
    onChange(stageKey, updated);
  }

  function addTask() {
    const lastEnd = tasks.length > 0 ? tasks[tasks.length - 1].endDate : todayIso();
    onChange(stageKey, [...tasks, {
      id: stageKey + "-" + Date.now(), title: "New task", owner: "ben.edwards",
      startDate: workingDayAdd(lastEnd, 1), endDate: workingDayAdd(lastEnd, 3),
      required: false, done: false, notes: "",
    }]);
  }

  function removeTask(i) { onChange(stageKey, tasks.filter((_, j) => j !== i)); }

  const progress = stageProgress(tasks);

  return (
    <div>
      {/* Stage header */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
        <span style={{ fontSize: 18 }}>{stage.icon}</span>
        <div style={{ flex: 1 }}>
          <p style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 14, color: stage.colour }}>{stage.label}</p>
          <p style={{ fontSize: 12, color: SC.textMuted, marginTop: 2 }}>{stage.description}</p>
        </div>
        {progress && (
          <div style={{ textAlign: "right", flexShrink: 0 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: progress.pct === 100 ? SC.green : SC.textSecond }}>{progress.done}/{progress.total}</span>
            <p style={{ fontSize: 10, color: SC.textMuted }}>tasks done</p>
          </div>
        )}
      </div>

      {/* Progress bar */}
      {progress && (
        <div style={{ height: 3, borderRadius: 99, background: SC.charcoalLow, marginBottom: 14, overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${progress.pct}%`, background: `linear-gradient(90deg, ${stage.colour}, ${stage.colour}bb)`, borderRadius: 99, transition: "width .4s ease" }} />
        </div>
      )}

      {/* Task table */}
      {tasks.length === 0 ? (
        <div style={{ textAlign: "center", padding: "20px 0", color: SC.textMuted, fontSize: 13 }}>
          No tasks yet.
          <button className="btn btn-sm" style={{ marginLeft: 8 }} onClick={() => {
            onChange(stageKey, buildDefaultTasks(stageKey, engagement.createdAt ? addDays(engagement.createdAt, 0) : todayIso()));
          }}>Load defaults</button>
        </div>
      ) : (
        <div className="card" style={{ marginBottom: 12 }}>
          <div style={{ display: "grid", gridTemplateColumns: "20px 1fr 120px 100px 100px 90px 32px", gap: 8, padding: "7px 16px", background: SC.charcoalMid, borderBottom: `1px solid ${SC.border}` }}>
            <span className="sc-label">✓</span>
            <span className="sc-label">Task</span>
            <span className="sc-label">Assigned to</span>
            <span className="sc-label">Start</span>
            <span className="sc-label">End</span>
            <span className="sc-label">Status</span>
            <span className="sc-label"></span>
          </div>
          {tasks.map((task, i) => (
            <div key={task.id || i} className={`task-row${task.done ? " done-row" : ""}`}>
              <input type="checkbox" checked={task.done} onChange={e => updateTask(i, "done", e.target.checked)} style={{ accentColor: stage.colour, cursor: "pointer" }} />
              <input value={task.title} onChange={e => updateTask(i, "title", e.target.value)} className="sc-input" style={{ fontSize: 12, padding: "5px 10px" }} />
              <select value={task.owner} onChange={e => updateTask(i, "owner", e.target.value)} className="sc-select" style={{ fontSize: 11, padding: "5px 8px" }}>
                {PEOPLE.map(p => <option key={p.key} value={p.key}>{p.name}</option>)}
              </select>
              <input type="date" value={task.startDate || ""} onChange={e => updateTask(i, "startDate", e.target.value)} className="sc-input" style={{ fontSize: 11, padding: "5px 8px" }} />
              <input type="date" value={task.endDate || ""} onChange={e => updateTask(i, "endDate", e.target.value)} className="sc-input" style={{ fontSize: 11, padding: "5px 8px" }} />
              <div>
                <span className={`pill ${task.done ? "pill-green" : task.required ? "pill-purple" : "pill-muted"}`} style={{ fontSize: 10 }}>
                  {task.done ? "Done" : task.required ? "Required" : "Optional"}
                </span>
              </div>
              <button className="btn-icon" onClick={() => removeTask(i)}>✕</button>
            </div>
          ))}
        </div>
      )}

      <button className="btn btn-sm" onClick={addTask}>+ Add task</button>
    </div>
  );
}

// ─── Engagement form ──────────────────────────────────────────────────────────
function EngagementForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(initial || { ...BLANK_ENGAGEMENT, id: Date.now(), createdAt: todayIso() });
  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 14 }}>
        <div>
          <p className="sc-label" style={{ marginBottom: 5 }}>Customer name *</p>
          <input className="sc-input" value={form.customer} onChange={e => upd("customer", e.target.value)} placeholder="e.g. Network Rail" />
        </div>
        <div>
          <p className="sc-label" style={{ marginBottom: 5 }}>CS Request ID</p>
          <input className="sc-input" value={form.csId} onChange={e => upd("csId", e.target.value)} placeholder="CS-00000" />
        </div>
        <div>
          <p className="sc-label" style={{ marginBottom: 5 }}>ARR (£)</p>
          <input className="sc-input" value={form.arr} onChange={e => upd("arr", e.target.value)} placeholder="e.g. 45000" type="number" />
        </div>
        <div>
          <p className="sc-label" style={{ marginBottom: 5 }}>T-shirt size</p>
          <select className="sc-select" value={form.tshirt} onChange={e => upd("tshirt", e.target.value)}>
            {["Small", "Standard", "Large", "Custom"].map(v => <option key={v}>{v}</option>)}
          </select>
        </div>
        <div>
          <p className="sc-label" style={{ marginBottom: 5 }}>Account Executive</p>
          <select className="sc-select" value={form.ae} onChange={e => upd("ae", e.target.value)}>
            {PEOPLE.filter(p => p.team === "Sales" || p.team === "Mgmt").map(p => <option key={p.key} value={p.key}>{p.name}</option>)}
          </select>
        </div>
        <div>
          <p className="sc-label" style={{ marginBottom: 5 }}>CSE Owner</p>
          <select className="sc-select" value={form.cse} onChange={e => upd("cse", e.target.value)}>
            {PEOPLE.filter(p => p.team === "CSE" || p.team === "TA").map(p => <option key={p.key} value={p.key}>{p.name}</option>)}
          </select>
        </div>
        <div>
          <p className="sc-label" style={{ marginBottom: 5 }}>CSM Owner</p>
          <select className="sc-select" value={form.csm} onChange={e => upd("csm", e.target.value)}>
            {PEOPLE.filter(p => p.team === "CSM" || p.team === "Mgmt").map(p => <option key={p.key} value={p.key}>{p.name}</option>)}
          </select>
        </div>
        <div>
          <p className="sc-label" style={{ marginBottom: 5 }}>Current stage</p>
          <select className="sc-select" value={form.currentStage} onChange={e => upd("currentStage", e.target.value)}>
            {STAGES.map(s => <option key={s.key} value={s.key}>{s.icon} {s.label}</option>)}
          </select>
        </div>
        <div>
          <p className="sc-label" style={{ marginBottom: 5 }}>RAG</p>
          <RAGSelect value={form.ragStatus} onChange={v => upd("ragStatus", v)} />
        </div>
        <div>
          <p className="sc-label" style={{ marginBottom: 5 }}>Region</p>
          <select className="sc-select" value={form.region} onChange={e => upd("region", e.target.value)}>
            {["EMEA", "APAC", "Americas"].map(v => <option key={v}>{v}</option>)}
          </select>
        </div>
      </div>
      <div style={{ marginBottom: 16 }}>
        <p className="sc-label" style={{ marginBottom: 5 }}>Notes</p>
        <textarea className="sc-textarea" value={form.notes} onChange={e => upd("notes", e.target.value)} placeholder="Internal context, risks, key contacts..." />
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        <button className="btn btn-primary" onClick={() => onSave(form)} disabled={!form.customer}>
          {initial?.id ? "Save changes" : "Create engagement →"}
        </button>
        <button className="btn btn-ghost" onClick={onCancel}>Cancel</button>
      </div>
    </div>
  );
}

// ─── Engagement detail view ───────────────────────────────────────────────────
function EngagementDetail({ engagement, onUpdate, onBack }) {
  const [activeTab, setActiveTab] = useState("overview");
  const [activeStage, setActiveStage] = useState(engagement.currentStage);
  const [editing, setEditing] = useState(false);

  const currentStageDef = STAGES.find(s => s.key === engagement.currentStage);

  function handleTaskChange(stageKey, updatedTasks) {
    onUpdate({ ...engagement, stageTasks: { ...engagement.stageTasks, [stageKey]: updatedTasks } });
  }

  function advanceStage() {
    const idx = STAGE_KEYS.indexOf(engagement.currentStage);
    if (idx < STAGE_KEYS.length - 1) {
      const nextKey = STAGE_KEYS[idx + 1];
      // Auto-populate tasks for next stage if empty
      const existing = engagement.stageTasks[nextKey];
      const nextTasks = (existing && existing.length > 0) ? existing : buildDefaultTasks(nextKey, todayIso());
      onUpdate({
        ...engagement,
        currentStage: nextKey,
        stageTasks: { ...engagement.stageTasks, [nextKey]: nextTasks },
      });
      setActiveStage(nextKey);
    }
  }

  function loadStageDefaults(stageKey) {
    const existing = engagement.stageTasks[stageKey] || [];
    if (existing.length > 0 && !window.confirm("Replace existing tasks with defaults?")) return;
    handleTaskChange(stageKey, buildDefaultTasks(stageKey, todayIso()));
  }

  // Overall progress
  const allTasks = STAGE_KEYS.flatMap(sk => engagement.stageTasks[sk] || []);
  const totalDone = allTasks.filter(t => t.done).length;
  const totalPct = allTasks.length > 0 ? Math.round((totalDone / allTasks.length) * 100) : 0;

  if (editing) {
    return (
      <div>
        <button className="btn btn-ghost" style={{ marginBottom: 16, fontSize: 12 }} onClick={() => setEditing(false)}>← Back to engagement</button>
        <div className="card" style={{ padding: 20 }}>
          <p style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 14, marginBottom: 16 }}>Edit engagement</p>
          <EngagementForm initial={engagement} onSave={e => { onUpdate(e); setEditing(false); }} onCancel={() => setEditing(false)} />
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Back + title */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 14 }}>
        <div>
          <button className="btn btn-ghost" style={{ fontSize: 12, marginBottom: 8 }} onClick={onBack}>← All engagements</button>
          <h2 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 22, color: SC.textPrimary }}>{engagement.customer}</h2>
          <p style={{ fontSize: 12, color: SC.textMuted, marginTop: 3 }}>
            {engagement.csId && <span style={{ marginRight: 12 }}>{engagement.csId}</span>}
            {engagement.arr && <span style={{ marginRight: 12 }}>£{Number(engagement.arr).toLocaleString()}</span>}
            <span style={{ marginRight: 12 }}>{engagement.region}</span>
            <span>{engagement.tshirt}</span>
          </p>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <span className={`pill pill-${engagement.ragStatus === "Green" ? "green" : engagement.ragStatus === "Red" ? "red" : "amber"}`}>
            {engagement.ragStatus === "Green" ? "🟢" : engagement.ragStatus === "Red" ? "🔴" : "🟠"} {engagement.ragStatus === "Green" ? "On Track" : engagement.ragStatus === "Red" ? "Off Track" : "At Risk"}
          </span>
          <button className="btn btn-ghost" style={{ fontSize: 12 }} onClick={() => setEditing(true)}>Edit</button>
        </div>
      </div>

      {/* Stage pipeline */}
      <div className="stage-pipeline" style={{ background: SC.surface, border: `1px solid ${SC.border}`, borderRadius: 12, marginBottom: 16 }}>
        {STAGES.map((s, i) => {
          const isCurrent = s.key === engagement.currentStage;
          const isPast = STAGE_KEYS.indexOf(s.key) < STAGE_KEYS.indexOf(engagement.currentStage);
          const tasks = engagement.stageTasks[s.key] || [];
          const prog = stageProgress(tasks);
          return (
            <div
              key={s.key}
              className={`stage-pip-item${activeStage === s.key ? " active-stage" : ""}`}
              style={{ background: isCurrent ? s.colour + "18" : isPast ? s.colour + "0A" : "transparent" }}
              onClick={() => { setActiveStage(s.key); setActiveTab("tasks"); }}
              title={s.label}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                <span style={{ fontSize: 14 }}>{s.icon}</span>
                <span style={{ fontSize: 10, fontWeight: isCurrent ? 700 : 500, color: isCurrent ? s.colour : isPast ? SC.textMuted : SC.textSecond }}>
                  {s.shortLabel}
                </span>
                {isPast && <span style={{ fontSize: 9, color: SC.green }}>✓</span>}
              </div>
              {prog && (
                <div style={{ height: 2, borderRadius: 99, background: SC.charcoalLow, marginTop: 4, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${prog.pct}%`, background: isPast ? SC.green : s.colour, borderRadius: 99 }} />
                </div>
              )}
              {isCurrent && <span style={{ fontSize: 9, color: s.colour, fontWeight: 600 }}>ACTIVE</span>}
            </div>
          );
        })}
      </div>

      {/* Overall progress */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16, background: SC.charcoalMid, borderRadius: 10, padding: "10px 16px", border: `1px solid ${SC.border}` }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <span style={{ fontSize: 12, color: SC.textMuted }}>Overall progress</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: totalPct === 100 ? SC.green : SC.textSecond }}>{totalDone}/{allTasks.length} tasks</span>
          </div>
          <div style={{ height: 5, borderRadius: 99, background: SC.charcoalLow, overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${totalPct}%`, background: `linear-gradient(90deg, ${SC.purple}, ${SC.blue})`, borderRadius: 99, transition: "width .4s" }} />
          </div>
        </div>
        <div style={{ flexShrink: 0 }}>
          {STAGE_KEYS.indexOf(engagement.currentStage) < STAGE_KEYS.length - 1 && (
            <button className="btn btn-success" style={{ fontSize: 12 }} onClick={advanceStage}>
              Advance → {STAGES[STAGE_KEYS.indexOf(engagement.currentStage) + 1]?.shortLabel}
            </button>
          )}
          {STAGE_KEYS.indexOf(engagement.currentStage) === STAGE_KEYS.length - 1 && (
            <span className="pill pill-green">🎉 Complete</span>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", borderBottom: `1px solid ${SC.border}`, marginBottom: 18, gap: 2 }}>
        {[["overview", "Overview"], ["tasks", "Tasks"], ["gantt", "Gantt"]].map(([id, label]) => (
          <button key={id} className={`tab${activeTab === id ? " active" : ""}`} onClick={() => setActiveTab(id)}>{label}</button>
        ))}
      </div>

      {/* Overview tab */}
      {activeTab === "overview" && (
        <div>
          {/* People row */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginBottom: 16 }}>
            {[["AE", engagement.ae], ["CSE Owner", engagement.cse], ["CSM Owner", engagement.csm]].map(([label, key]) => {
              const p = personByKey(key);
              return (
                <div key={label} style={{ background: SC.charcoalMid, border: `1px solid ${SC.border}`, borderRadius: 10, padding: "12px 14px", display: "flex", alignItems: "center", gap: 10 }}>
                  <Avatar personKey={key} size={32} />
                  <div>
                    <p style={{ fontSize: 10, color: SC.textMuted, textTransform: "uppercase", letterSpacing: ".06em" }}>{label}</p>
                    <p style={{ fontSize: 13, fontWeight: 500, color: SC.textPrimary }}>{p.name}</p>
                    <p style={{ fontSize: 10, color: SC.textMuted }}>{p.team}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Stage summary */}
          <p style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 13, color: SC.textPrimary, marginBottom: 10 }}>Stage summary</p>
          <div className="card" style={{ marginBottom: 16 }}>
            {STAGES.map((s, i) => {
              const tasks = engagement.stageTasks[s.key] || [];
              const prog = stageProgress(tasks);
              const isCurrent = s.key === engagement.currentStage;
              const isPast = STAGE_KEYS.indexOf(s.key) < STAGE_KEYS.indexOf(engagement.currentStage);
              const isFuture = !isCurrent && !isPast;
              return (
                <div key={s.key} style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 18px", borderBottom: i < STAGES.length - 1 ? `1px solid ${SC.border}` : "none", opacity: isFuture ? 0.5 : 1 }}>
                  <span style={{ fontSize: 16, flexShrink: 0 }}>{s.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: isCurrent && prog ? 5 : 0 }}>
                      <span style={{ fontSize: 13, color: isCurrent ? s.colour : SC.textPrimary, fontWeight: isCurrent ? 600 : 400 }}>{s.label}</span>
                      {isCurrent && <span className="pill" style={{ background: s.colour + "22", color: s.colour, fontSize: 9 }}>ACTIVE</span>}
                      {isPast && <span style={{ fontSize: 11, color: SC.green }}>✓ Complete</span>}
                    </div>
                    {isCurrent && prog && (
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{ flex: 1, height: 3, borderRadius: 99, background: SC.charcoalLow, overflow: "hidden" }}>
                          <div style={{ height: "100%", width: `${prog.pct}%`, background: s.colour, borderRadius: 99 }} />
                        </div>
                        <span style={{ fontSize: 11, color: SC.textMuted, flexShrink: 0 }}>{prog.done}/{prog.total}</span>
                      </div>
                    )}
                  </div>
                  <button className="btn btn-sm" onClick={() => { setActiveStage(s.key); setActiveTab("tasks"); }}>
                    {isFuture ? "Plan" : "View"}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Notes */}
          {engagement.notes && (
            <div style={{ background: SC.charcoalMid, border: `1px solid ${SC.border}`, borderRadius: 10, padding: "12px 16px" }}>
              <p className="sc-label" style={{ marginBottom: 6 }}>Notes</p>
              <p style={{ fontSize: 13, color: SC.textSecond, lineHeight: 1.6 }}>{engagement.notes}</p>
            </div>
          )}
        </div>
      )}

      {/* Tasks tab */}
      {activeTab === "tasks" && (
        <div>
          {/* Stage selector */}
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }}>
            {STAGES.map(s => (
              <button
                key={s.key}
                className="btn"
                style={{
                  fontSize: 12, padding: "5px 12px",
                  background: activeStage === s.key ? s.colour + "22" : SC.charcoalMid,
                  color: activeStage === s.key ? s.colour : SC.textSecond,
                  border: `1px solid ${activeStage === s.key ? s.colour + "66" : SC.border}`,
                  borderRadius: 8,
                }}
                onClick={() => setActiveStage(s.key)}
              >
                {s.icon} {s.shortLabel}
              </button>
            ))}
          </div>

          {/* Active stage tasks */}
          <div className="card" style={{ padding: 18 }}>
            <StageTaskPanel engagement={engagement} stageKey={activeStage} onChange={handleTaskChange} />
          </div>

          {/* Load defaults shortcut */}
          {(engagement.stageTasks[activeStage] || []).length === 0 && (
            <button className="btn btn-ghost" style={{ marginTop: 10, fontSize: 12 }} onClick={() => loadStageDefaults(activeStage)}>
              Load default tasks for this stage
            </button>
          )}
        </div>
      )}

      {/* Gantt tab */}
      {activeTab === "gantt" && (
        <div>
          <p style={{ fontSize: 12, color: SC.textMuted, marginBottom: 14 }}>
            Showing all stages with tasks defined. Bars represent start → end dates. Tick tasks as done to track progress.
          </p>
          <div className="card" style={{ padding: 18 }}>
            <GanttChart engagement={engagement} />
          </div>
          <p style={{ fontSize: 11, color: SC.textMuted, marginTop: 8 }}>
            Tip: Go to the Tasks tab to adjust dates — the Gantt updates live.
          </p>
        </div>
      )}
    </div>
  );
}

// ─── Pipeline overview (all engagements list) ────────────────────────────────
function PipelineView({ engagements, onSelect, onNew }) {
  const [filter, setFilter] = useState("all");

  const filtered = engagements.filter(e => {
    if (filter === "all") return true;
    if (filter === "active") return !["go-live", "csm-ongoing"].includes(e.currentStage);
    if (filter === "at-risk") return e.ragStatus !== "Green";
    return e.currentStage === filter;
  });

  // Stage distribution
  const stageCounts = {};
  STAGES.forEach(s => { stageCounts[s.key] = engagements.filter(e => e.currentStage === s.key).length; });

  // Pipeline value
  const totalArr = engagements.reduce((s, e) => s + (Number(e.arr) || 0), 0);

  return (
    <div>
      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginBottom: 18 }}>
        {[
          { label: "Total engagements", v: engagements.length, c: SC.purpleDim },
          { label: "At risk / off track", v: engagements.filter(e => e.ragStatus !== "Green").length, c: SC.amber },
          { label: "Pipeline ARR", v: totalArr > 0 ? `£${(totalArr / 1000).toFixed(0)}k` : "—", c: SC.green },
          { label: "In delivery", v: engagements.filter(e => ["solution-delivery", "onboarding"].includes(e.currentStage)).length, c: SC.blue },
        ].map(s => (
          <div key={s.label} style={{ background: SC.charcoalMid, border: `1px solid ${SC.border}`, borderRadius: 12, padding: "14px 16px" }}>
            <p className="sc-label" style={{ marginBottom: 6 }}>{s.label}</p>
            <p style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 24, color: s.c }}>{s.v}</p>
          </div>
        ))}
      </div>

      {/* Stage funnel */}
      <div className="card" style={{ marginBottom: 16 }}>
        <div className="card-head">
          <span style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 13 }}>Pipeline by stage</span>
          <button className="btn btn-primary" style={{ fontSize: 12, padding: "6px 14px" }} onClick={onNew}>+ New engagement</button>
        </div>
        <div style={{ display: "flex", gap: 0, overflow: "hidden" }}>
          {STAGES.map((s, i) => {
            const count = stageCounts[s.key];
            const isFilter = filter === s.key;
            return (
              <div
                key={s.key}
                onClick={() => setFilter(isFilter ? "all" : s.key)}
                style={{
                  flex: 1, padding: "12px 10px", textAlign: "center", cursor: "pointer",
                  background: isFilter ? s.colour + "22" : "transparent",
                  borderRight: i < STAGES.length - 1 ? `1px solid ${SC.border}` : "none",
                  transition: ".15s",
                }}
              >
                <p style={{ fontSize: 16, marginBottom: 4 }}>{s.icon}</p>
                <p style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 18, color: isFilter ? s.colour : count > 0 ? SC.textPrimary : SC.textMuted }}>{count}</p>
                <p style={{ fontSize: 9, color: isFilter ? s.colour : SC.textMuted, textTransform: "uppercase", letterSpacing: ".05em" }}>{s.shortLabel}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Filter bar */}
      <div style={{ display: "flex", gap: 6, marginBottom: 12, flexWrap: "wrap" }}>
        {[["all", "All"], ["active", "Active"], ["at-risk", "At risk"]].map(([k, l]) => (
          <button
            key={k}
            className="btn"
            style={{ fontSize: 11, padding: "4px 10px", borderRadius: 8, background: filter === k ? SC.purpleTint : SC.charcoalMid, color: filter === k ? SC.purpleDim : SC.textSecond, border: `1px solid ${filter === k ? SC.purple + "44" : SC.border}` }}
            onClick={() => setFilter(k)}
          >{l}</button>
        ))}
      </div>

      {/* Engagement list */}
      <div className="card">
        {/* Headers */}
        <div style={{ display: "flex", gap: 10, padding: "8px 18px", borderBottom: `1px solid ${SC.border}`, background: SC.charcoalMid }}>
          <span className="sc-label" style={{ flex: 1 }}>Customer</span>
          <span className="sc-label" style={{ minWidth: 100 }}>Stage</span>
          <span className="sc-label" style={{ minWidth: 60 }}>Size</span>
          <span className="sc-label" style={{ minWidth: 80 }}>CSE</span>
          <span className="sc-label" style={{ width: 36, textAlign: "center" }}>RAG</span>
          <span className="sc-label" style={{ minWidth: 70, textAlign: "right" }}>Progress</span>
        </div>
        {filtered.length === 0 && (
          <p style={{ fontSize: 13, color: SC.textMuted, padding: "20px 18px", textAlign: "center" }}>
            No engagements yet.{" "}
            <span style={{ color: SC.purpleDim, cursor: "pointer", textDecoration: "underline" }} onClick={onNew}>Add the first one →</span>
          </p>
        )}
        {filtered.map((e, i) => {
          const stage = STAGES.find(s => s.key === e.currentStage);
          const allT = STAGE_KEYS.flatMap(sk => e.stageTasks[sk] || []);
          const done = allT.filter(t => t.done).length;
          const pct = allT.length > 0 ? Math.round((done / allT.length) * 100) : 0;
          const cse = personByKey(e.cse);
          return (
            <div key={e.id} className="row" onClick={() => onSelect(e)}>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 13, fontWeight: 500, color: SC.textPrimary }}>{e.customer}</p>
                {e.csId && <p style={{ fontSize: 11, color: SC.textMuted }}>{e.csId}</p>}
              </div>
              <div style={{ minWidth: 100, display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ fontSize: 12 }}>{stage?.icon}</span>
                <span style={{ fontSize: 12, color: stage?.colour }}>{stage?.shortLabel}</span>
              </div>
              <span style={{ fontSize: 12, color: SC.textMuted, minWidth: 60 }}>{e.tshirt}</span>
              <div style={{ minWidth: 80, display: "flex", alignItems: "center", gap: 5 }}>
                <Avatar personKey={e.cse} size={22} />
                <span style={{ fontSize: 11, color: SC.textSecond }}>{cse.name.split(" ")[0]}</span>
              </div>
              <div style={{ width: 36, textAlign: "center", fontSize: 13 }}>
                {e.ragStatus === "Green" ? "🟢" : e.ragStatus === "Red" ? "🔴" : "🟠"}
              </div>
              <div style={{ minWidth: 70, textAlign: "right" }}>
                {allT.length > 0 ? (
                  <div>
                    <div style={{ height: 4, borderRadius: 99, background: SC.charcoalLow, overflow: "hidden", marginBottom: 2, width: 60, marginLeft: "auto" }}>
                      <div style={{ height: "100%", width: `${pct}%`, background: pct === 100 ? SC.green : SC.purple, borderRadius: 99 }} />
                    </div>
                    <span style={{ fontSize: 10, color: SC.textMuted }}>{pct}%</span>
                  </div>
                ) : (
                  <span style={{ fontSize: 11, color: SC.textMuted }}>—</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Main app ─────────────────────────────────────────────────────────────────
export default function App() {
  const [engagements, setEngagements] = useState([]);
  const [selected, setSelected] = useState(null);
  const [creating, setCreating] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadData(); }, []);

  async function loadData() {
    try {
      const r = await window.storage.get("lifecycle:engagements", true);
      if (r?.value) setEngagements(JSON.parse(r.value));
    } catch {}
    setLoading(false);
  }

  async function save(list) {
    setEngagements(list);
    try { await window.storage.set("lifecycle:engagements", JSON.stringify(list), true); } catch {}
  }

  async function handleCreate(form) {
    // Auto-populate tasks for the current stage
    const tasks = buildDefaultTasks(form.currentStage, form.createdAt || todayIso());
    const newE = { ...form, stageTasks: { ...form.stageTasks, [form.currentStage]: tasks } };
    await save([...engagements, newE]);
    setCreating(false);
    setSelected(newE);
  }

  async function handleUpdate(updated) {
    const list = engagements.map(e => e.id === updated.id ? updated : e);
    await save(list);
    setSelected(updated);
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this engagement?")) return;
    const list = engagements.filter(e => e.id !== id);
    await save(list);
    setSelected(null);
  }

  return (
    <div className="app">
      <style>{CSS}</style>

      {/* Header */}
      <div className="header">
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
          <div className="sc-mark">SC</div>
          <span style={{ fontSize: 11, color: SC.textMuted, letterSpacing: ".04em" }}>Customer Success Engineering &nbsp;/&nbsp; Customer Lifecycle</span>
          {selected && (
            <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
              <button className="btn btn-danger" style={{ fontSize: 11, padding: "5px 10px" }} onClick={() => handleDelete(selected.id)}>Delete</button>
            </div>
          )}
        </div>
        <h1 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 20, color: SC.textPrimary }}>
          {selected ? selected.customer : "Customer Lifecycle Manager"}
        </h1>
        <p style={{ fontSize: 12, color: SC.textMuted, marginTop: 4 }}>
          {selected
            ? `${STAGES.find(s => s.key === selected.currentStage)?.label} stage · ${selected.tshirt} · ${selected.region}`
            : `End-to-end engagement tracking · Sales → Onboarding → Delivery → CSM`
          }
        </p>
      </div>

      <div className="body">
        {loading && (
          <div style={{ textAlign: "center", padding: "48px 0" }}>
            <div className="thinking" style={{ justifyContent: "center" }}><span /><span /><span /></div>
            <p style={{ fontSize: 13, color: SC.textMuted, marginTop: 12 }}>Loading...</p>
          </div>
        )}

        {!loading && creating && (
          <div>
            <button className="btn btn-ghost" style={{ fontSize: 12, marginBottom: 16 }} onClick={() => setCreating(false)}>← Back</button>
            <div className="card" style={{ padding: 22 }}>
              <p style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 15, marginBottom: 16 }}>New engagement</p>
              <EngagementForm onSave={handleCreate} onCancel={() => setCreating(false)} />
            </div>
          </div>
        )}

        {!loading && !creating && !selected && (
          <PipelineView
            engagements={engagements}
            onSelect={e => setSelected(e)}
            onNew={() => setCreating(true)}
          />
        )}

        {!loading && !creating && selected && (
          <EngagementDetail
            engagement={selected}
            onUpdate={handleUpdate}
            onBack={() => setSelected(null)}
          />
        )}
      </div>
    </div>
  );
}
