/* ProManage - Main CSS */
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');

:root {
  --bg: #f5f4f0;
  --card: #ffffff;
  --text: #1a1a2e;
  --text2: #666;
  --text3: #aaa;
  --border: #e8e8e8;
  --accent: #4ade80;
  --accent2: #22c55e;
  --blue: #3b82f6;
  --orange: #f97316;
  --red: #ef4444;
  --purple: #8b5cf6;
  --yellow: #eab308;
  --sidebar-w: 260px;
  --header-h: 64px;
  --radius: 16px;
  --shadow: 0 4px 24px rgba(0,0,0,0.06);
  --shadow-lg: 0 12px 48px rgba(0,0,0,0.10);
}

* { margin:0; padding:0; box-sizing:border-box; }
html { scroll-behavior:smooth; }
body {
  font-family: 'DM Sans', sans-serif;
  background: var(--bg);
  color: var(--text);
  min-height: 100vh;
}

/* ─── LAYOUT ──────────────────────────────────── */
.app-layout { display:flex; min-height:100vh; }

.sidebar {
  width: var(--sidebar-w);
  background: #1a1a2e;
  position: fixed; top:0; left:0; height:100vh;
  display:flex; flex-direction:column;
  z-index:50; transition:transform .3s ease;
  overflow-y:auto; overflow-x:hidden;
}
.sidebar::-webkit-scrollbar { width:4px; }
.sidebar::-webkit-scrollbar-thumb { background:#333; border-radius:2px; }

.sidebar-brand {
  padding: 24px 20px 20px;
  display:flex; align-items:center; gap:12px;
  border-bottom:1px solid rgba(255,255,255,0.08);
}
.brand-icon-sm {
  width:36px; height:36px; background:#4ade80;
  border-radius:10px; display:flex; align-items:center; justify-content:center;
  font-family:'Syne',sans-serif; font-weight:800; font-size:16px; color:#1a1a2e;
}
.brand-text { font-family:'Syne',sans-serif; font-size:18px; font-weight:800; color:#fff; }
.brand-text span { color:#4ade80; }

.sidebar-user {
  padding:16px 20px;
  border-bottom:1px solid rgba(255,255,255,0.08);
}
.user-avatar {
  width:36px; height:36px; border-radius:10px;
  background:linear-gradient(135deg,#4ade80,#22c55e);
  display:flex; align-items:center; justify-content:center;
  font-size:13px; font-weight:700; color:#1a1a2e;
  flex-shrink:0;
}
.user-info-wrap { display:flex; align-items:center; gap:10px; }
.user-name { font-size:13px; font-weight:600; color:#fff; }
.user-role { font-size:11px; color:#888; text-transform:capitalize; }

.sidebar-nav { padding:12px 12px; flex:1; }
.nav-section-title { font-size:10px; font-weight:600; color:#555; text-transform:uppercase; letter-spacing:1.2px; padding:8px 10px 4px; }
.nav-item {
  display:flex; align-items:center; gap:10px; padding:10px 12px;
  border-radius:10px; text-decoration:none; color:#888;
  font-size:13px; font-weight:500; margin-bottom:2px;
  transition:all .2s; cursor:pointer; border:none; background:none;
  width:100%; text-align:left;
}
.nav-item:hover { background:rgba(255,255,255,0.06); color:#ccc; }
.nav-item.active { background:rgba(74,222,128,0.15); color:#4ade80; }
.nav-item .nav-icon { font-size:16px; width:20px; text-align:center; }
.nav-item .nav-badge {
  margin-left:auto; background:#ef4444; color:#fff;
  font-size:10px; font-weight:700; padding:2px 6px; border-radius:20px;
}

.sidebar-bottom {
  padding:12px; border-top:1px solid rgba(255,255,255,0.08);
}
.btn-logout {
  display:flex; align-items:center; gap:10px; padding:10px 12px;
  border-radius:10px; color:#888; font-size:13px; font-weight:500;
  cursor:pointer; border:none; background:none; width:100%; transition:all .2s;
}
.btn-logout:hover { background:rgba(239,68,68,0.12); color:#ef4444; }

/* ─── MAIN CONTENT ────────────────────────────── */
.main-content {
  margin-left: var(--sidebar-w);
  flex:1; display:flex; flex-direction:column; min-height:100vh;
}
.topbar {
  height: var(--header-h); background:#fff; border-bottom:1px solid var(--border);
  display:flex; align-items:center; justify-content:space-between;
  padding:0 28px; position:sticky; top:0; z-index:40;
  box-shadow:0 1px 0 var(--border);
}
.topbar-left { display:flex; align-items:center; gap:12px; }
.page-title { font-family:'Syne',sans-serif; font-size:18px; font-weight:700; color:var(--text); }
.breadcrumb { font-size:12px; color:var(--text3); }
.topbar-right { display:flex; align-items:center; gap:12px; }
.topbar-btn {
  width:38px; height:38px; border-radius:10px; border:none; background:var(--bg);
  cursor:pointer; font-size:16px; display:flex; align-items:center; justify-content:center;
  position:relative; transition:all .2s;
}
.topbar-btn:hover { background:var(--border); }
.notif-dot {
  position:absolute; top:7px; right:7px; width:8px; height:8px;
  background:#ef4444; border-radius:50%; border:2px solid #fff;
}
.page-content { padding:24px 28px; flex:1; }

/* ─── CARDS ───────────────────────────────────── */
.card {
  background:var(--card); border-radius:var(--radius);
  border:1px solid var(--border); overflow:hidden;
}
.card-header { padding:20px 24px 0; display:flex; align-items:center; justify-content:space-between; }
.card-title { font-family:'Syne',sans-serif; font-size:15px; font-weight:700; color:var(--text); }
.card-body { padding:20px 24px; }

/* ─── STATS GRID ──────────────────────────────── */
.stats-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:16px; margin-bottom:24px; }
.stat-card {
  background:var(--card); border-radius:var(--radius); border:1px solid var(--border);
  padding:20px 22px; position:relative; overflow:hidden; transition:transform .2s, box-shadow .2s;
}
.stat-card:hover { transform:translateY(-2px); box-shadow:var(--shadow-lg); }
.stat-card::before {
  content:''; position:absolute; top:0; right:0; width:80px; height:80px;
  border-radius:0 var(--radius) 0 100%; opacity:.08;
}
.stat-card.green::before { background:var(--accent); }
.stat-card.blue::before { background:var(--blue); }
.stat-card.orange::before { background:var(--orange); }
.stat-card.purple::before { background:var(--purple); }
.stat-icon { font-size:22px; margin-bottom:12px; }
.stat-value { font-family:'Syne',sans-serif; font-size:28px; font-weight:800; color:var(--text); }
.stat-label { font-size:12px; color:var(--text2); margin-top:2px; }
.stat-change { font-size:11px; margin-top:6px; font-weight:600; }
.stat-change.up { color:var(--accent2); }
.stat-change.down { color:var(--red); }

/* ─── GRID LAYOUTS ────────────────────────────── */
.grid-2 { display:grid; grid-template-columns:1fr 1fr; gap:16px; }
.grid-3 { display:grid; grid-template-columns:1fr 1fr 1fr; gap:16px; }
.grid-12 { display:grid; grid-template-columns:1fr 2fr; gap:16px; }
.grid-21 { display:grid; grid-template-columns:2fr 1fr; gap:16px; }

/* ─── BADGES ──────────────────────────────────── */
.badge {
  display:inline-flex; align-items:center; padding:3px 10px;
  border-radius:20px; font-size:11px; font-weight:600; text-transform:capitalize;
}
.badge-green { background:#dcfce7; color:#16a34a; }
.badge-blue { background:#dbeafe; color:#1d4ed8; }
.badge-orange { background:#ffedd5; color:#c2410c; }
.badge-red { background:#fee2e2; color:#dc2626; }
.badge-purple { background:#ede9fe; color:#7c3aed; }
.badge-gray { background:#f1f5f9; color:#64748b; }
.badge-yellow { background:#fefce8; color:#a16207; }

/* ─── PROGRESS BAR ────────────────────────────── */
.progress-bar {
  width:100%; height:6px; background:#f0f0f0; border-radius:3px; overflow:hidden;
}
.progress-fill {
  height:100%; border-radius:3px; transition:width .5s ease;
  background:linear-gradient(90deg,#4ade80,#22c55e);
}
.progress-fill.blue { background:linear-gradient(90deg,#3b82f6,#1d4ed8); }
.progress-fill.orange { background:linear-gradient(90deg,#f97316,#ea580c); }
.progress-fill.red { background:linear-gradient(90deg,#ef4444,#dc2626); }

/* ─── TABLES ──────────────────────────────────── */
.table-wrap { overflow-x:auto; }
table { width:100%; border-collapse:collapse; font-size:13px; }
thead th {
  background:#fafafa; padding:10px 16px; text-align:left;
  font-size:11px; font-weight:600; color:var(--text3); text-transform:uppercase;
  letter-spacing:.8px; border-bottom:1px solid var(--border);
}
tbody td { padding:13px 16px; border-bottom:1px solid var(--border); vertical-align:middle; }
tbody tr:last-child td { border-bottom:none; }
tbody tr:hover { background:#fafafa; }

/* ─── BUTTONS ─────────────────────────────────── */
.btn {
  display:inline-flex; align-items:center; gap:6px; padding:8px 18px;
  border-radius:10px; font-family:'DM Sans',sans-serif; font-size:13px;
  font-weight:600; cursor:pointer; transition:all .2s; border:none; text-decoration:none;
}
.btn-primary { background:#1a1a2e; color:#fff; }
.btn-primary:hover { background:#2d2d5e; transform:translateY(-1px); box-shadow:0 4px 14px rgba(26,26,46,.25); }
.btn-accent { background:#4ade80; color:#1a1a2e; }
.btn-accent:hover { background:#22c55e; transform:translateY(-1px); }
.btn-danger { background:#fee2e2; color:#dc2626; }
.btn-danger:hover { background:#dc2626; color:#fff; }
.btn-success { background:#dcfce7; color:#16a34a; }
.btn-success:hover { background:#16a34a; color:#fff; }
.btn-ghost { background:transparent; color:var(--text2); border:1px solid var(--border); }
.btn-ghost:hover { background:var(--bg); }
.btn-sm { padding:5px 12px; font-size:12px; border-radius:8px; }

/* ─── FORMS ───────────────────────────────────── */
.form-group { margin-bottom:16px; }
.form-group label { font-size:13px; font-weight:500; color:var(--text2); display:block; margin-bottom:6px; }
.form-group input, .form-group select, .form-group textarea {
  width:100%; padding:10px 14px; border:1px solid var(--border);
  border-radius:10px; font-family:'DM Sans',sans-serif; font-size:13px;
  color:var(--text); background:#fff; transition:all .2s; outline:none;
}
.form-group input:focus, .form-group select:focus, .form-group textarea:focus {
  border-color:#4ade80; box-shadow:0 0 0 3px rgba(74,222,128,.12);
}
.form-group textarea { resize:vertical; min-height:80px; }
.form-row { display:grid; grid-template-columns:1fr 1fr; gap:14px; }

/* ─── MODAL ───────────────────────────────────── */
.modal-overlay {
  display:none; position:fixed; inset:0; background:rgba(0,0,0,0.4);
  backdrop-filter:blur(4px); z-index:200; align-items:center; justify-content:center;
  overflow-y:auto; padding:20px;
}
.modal-overlay.open { display:flex; }
.modal {
  background:#fff; border-radius:20px; width:560px; max-width:100%;
  box-shadow:0 24px 80px rgba(0,0,0,.15); animation:modalIn .35s cubic-bezier(.22,.68,0,1.15) both;
}
@keyframes modalIn { from{opacity:0;transform:scale(.94) translateY(20px)} to{opacity:1;transform:scale(1) translateY(0)} }
.modal-header {
  padding:24px 28px 20px; border-bottom:1px solid var(--border);
  display:flex; align-items:center; justify-content:space-between;
}
.modal-header h3 { font-family:'Syne',sans-serif; font-size:17px; font-weight:700; }
.modal-close { background:none; border:none; font-size:20px; cursor:pointer; color:var(--text3); padding:4px; }
.modal-close:hover { color:var(--text); }
.modal-body { padding:24px 28px; }
.modal-footer { padding:16px 28px 24px; display:flex; gap:10px; justify-content:flex-end; border-top:1px solid var(--border); }

/* ─── TOAST ───────────────────────────────────── */
#toast-container { position:fixed; bottom:24px; right:24px; z-index:999; display:flex; flex-direction:column; gap:10px; }
.toast {
  background:#1a1a2e; color:#fff; padding:12px 20px; border-radius:12px;
  font-size:13px; font-weight:500; box-shadow:0 8px 32px rgba(0,0,0,.2);
  animation:toastIn .3s ease; display:flex; align-items:center; gap:8px; min-width:280px;
}
@keyframes toastIn { from{opacity:0;transform:translateX(100%)} to{opacity:1;transform:translateX(0)} }
.toast.success { border-left:4px solid #4ade80; }
.toast.error { border-left:4px solid #ef4444; }
.toast.info { border-left:4px solid #3b82f6; }
.toast.warning { border-left:4px solid #f97316; }

/* ─── AVATAR ──────────────────────────────────── */
.avatar {
  display:inline-flex; align-items:center; justify-content:center;
  border-radius:10px; font-weight:700; color:#fff; flex-shrink:0;
  font-size:12px;
}
.avatar-sm { width:32px; height:32px; font-size:11px; border-radius:8px; }
.avatar-md { width:40px; height:40px; font-size:13px; }
.avatar-lg { width:56px; height:56px; font-size:16px; border-radius:14px; }
.avatar-xl { width:72px; height:72px; font-size:22px; border-radius:18px; }

/* ─── EMPTY STATE ─────────────────────────────── */
.empty-state { text-align:center; padding:48px 24px; }
.empty-icon { font-size:48px; margin-bottom:12px; }
.empty-title { font-family:'Syne',sans-serif; font-size:16px; font-weight:700; color:var(--text); margin-bottom:6px; }
.empty-sub { font-size:13px; color:var(--text3); }

/* ─── TABS ────────────────────────────────────── */
.page-tabs { display:flex; gap:4px; background:var(--bg); border-radius:12px; padding:4px; margin-bottom:20px; width:fit-content; }
.page-tab {
  padding:8px 18px; border-radius:9px; font-size:13px; font-weight:500; color:var(--text2);
  cursor:pointer; transition:all .2s; border:none; background:transparent;
}
.page-tab.active { background:#fff; color:var(--text); box-shadow:var(--shadow); font-weight:600; }

/* ─── SEARCH / FILTER BAR ─────────────────────── */
.search-filter-bar { display:flex; align-items:center; gap:10px; margin-bottom:20px; }
.search-input-wrap { position:relative; flex:1; max-width:320px; }
.search-input-wrap input { padding-left:36px; }
.search-icon { position:absolute; left:12px; top:50%; transform:translateY(-50%); color:var(--text3); font-size:14px; }
.filter-select { padding:9px 14px; border:1px solid var(--border); border-radius:10px; font-size:13px; background:#fff; cursor:pointer; outline:none; color:var(--text); }

/* ─── KANBAN ──────────────────────────────────── */
.kanban-board { display:flex; gap:16px; overflow-x:auto; padding-bottom:12px; }
.kanban-col { min-width:260px; max-width:300px; flex-shrink:0; }
.kanban-col-header { display:flex; align-items:center; justify-content:space-between; margin-bottom:12px; padding:10px 14px; border-radius:10px; background:#fff; border:1px solid var(--border); }
.kanban-col-title { font-size:13px; font-weight:700; color:var(--text); }
.kanban-col-count { font-size:11px; font-weight:700; padding:2px 8px; border-radius:20px; }
.kanban-card { background:#fff; border-radius:12px; border:1px solid var(--border); padding:14px; margin-bottom:10px; cursor:pointer; transition:all .2s; }
.kanban-card:hover { transform:translateY(-2px); box-shadow:var(--shadow-lg); border-color:#ccc; }
.kanban-card-title { font-size:13px; font-weight:600; color:var(--text); margin-bottom:8px; }
.kanban-card-meta { display:flex; align-items:center; justify-content:space-between; margin-top:10px; }

/* ─── CHART AREA ──────────────────────────────── */
.chart-container { position:relative; padding:0; }
.mini-bar-chart { display:flex; align-items:flex-end; gap:6px; height:60px; }
.mini-bar { flex:1; border-radius:4px 4px 0 0; min-height:4px; background:#4ade80; transition:height .5s; }
.mini-bar:nth-child(even) { background:#3b82f6; }

/* ─── TIMELINE ────────────────────────────────── */
.timeline { padding:4px 0; }
.timeline-item { display:flex; gap:14px; padding-bottom:20px; position:relative; }
.timeline-item:last-child { padding-bottom:0; }
.timeline-dot { width:10px; height:10px; border-radius:50%; background:#4ade80; flex-shrink:0; margin-top:5px; position:relative; z-index:1; }
.timeline-line { position:absolute; left:4px; top:15px; bottom:0; width:2px; background:#f0f0f0; }
.timeline-item:last-child .timeline-line { display:none; }
.timeline-content { flex:1; }
.timeline-text { font-size:13px; color:var(--text); }
.timeline-date { font-size:11px; color:var(--text3); margin-top:2px; }

/* ─── MISC ────────────────────────────────────── */
.divider { height:1px; background:var(--border); margin:16px 0; }
.text-sm { font-size:12px; }
.text-xs { font-size:11px; }
.text-muted { color:var(--text3); }
.fw-bold { font-weight:700; }
.mb-16 { margin-bottom:16px; }
.mt-16 { margin-top:16px; }
.gap-10 { gap:10px; }
.flex { display:flex; }
.flex-center { display:flex; align-items:center; }
.flex-between { display:flex; align-items:center; justify-content:space-between; }
.w-full { width:100%; }

/* ─── RESPONSIVE ──────────────────────────────── */
@media (max-width:768px) {
  .stats-grid { grid-template-columns:1fr 1fr; }
  .grid-2, .grid-3, .grid-12, .grid-21 { grid-template-columns:1fr; }
  .sidebar { transform:translateX(-100%); }
  .main-content { margin-left:0; }
  .page-content { padding:16px; }
}
