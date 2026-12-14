:root{
  --green-900:#0f2e22; --green-800:#14432f; --green-700:#1b5e3f; --green-600:#2d7a52;
  --green-500:#3f9d6b; --green-100:#e3f2e9; --green-50:#f1f8f3;
  --tomato:#d64533; --tomato-dark:#b23526; --tomato-soft:#fbe9e6;
  --amber:#c98a1b; --amber-soft:#fbf1dc;
  --ink:#1c2620; --ink-soft:#4a5a50; --muted:#7a8a80;
  --paper:#f7f5ef; --card:#ffffff; --line:#e2e6df;
  --shadow:0 1px 2px rgba(20,40,30,.05),0 8px 24px -12px rgba(20,40,30,.18);
  --radius:16px;
}
*{margin:0;padding:0;box-sizing:border-box}
html{scroll-behavior:smooth}
body{font-family:'Inter',system-ui,sans-serif;background:var(--paper);color:var(--ink);line-height:1.6;-webkit-font-smoothing:antialiased}
h1,h2,h3,h4{font-family:'Fraunces',Georgia,serif;line-height:1.15;font-weight:600;letter-spacing:-.01em}
a{color:inherit;text-decoration:none}
.mono{font-family:'JetBrains Mono',monospace}

/* ---------- Layout ---------- */
.app{display:flex;min-height:100vh}
.sidebar{width:270px;flex-shrink:0;background:var(--green-900);color:#dfeee6;position:fixed;top:0;bottom:0;left:0;display:flex;flex-direction:column;z-index:60;transition:transform .3s ease}
.sidebar .brand{padding:26px 24px 20px;border-bottom:1px solid rgba(255,255,255,.08)}
.brand .logo{display:flex;align-items:center;gap:11px;margin-bottom:6px}
.brand .logo .mark{width:38px;height:38px;border-radius:11px;background:linear-gradient(135deg,var(--green-500),var(--green-700));display:grid;place-items:center;font-size:20px;box-shadow:0 4px 14px rgba(0,0,0,.3)}
.brand h1{font-size:1.02rem;color:#fff;font-weight:600;letter-spacing:-.01em}
.brand .sub{font-size:.7rem;color:#8fb8a2;letter-spacing:.14em;text-transform:uppercase;margin-top:2px}
.nav{padding:16px 12px;flex:1;overflow-y:auto}
.nav .group-label{font-size:.66rem;letter-spacing:.16em;text-transform:uppercase;color:#6f9a83;padding:14px 12px 6px}
.nav button{width:100%;display:flex;align-items:center;gap:12px;padding:11px 13px;border:none;background:none;color:#c3d8cc;font-family:inherit;font-size:.9rem;font-weight:500;border-radius:10px;cursor:pointer;text-align:left;transition:.16s;margin-bottom:2px}
.nav button .ic{width:20px;text-align:center;font-size:1rem;opacity:.85}
.nav button:hover{background:rgba(255,255,255,.06);color:#fff}
.nav button.active{background:var(--green-600);color:#fff;box-shadow:0 4px 14px -4px rgba(0,0,0,.4)}
.nav button.active .ic{opacity:1}
.sidebar .foot{padding:16px 22px;border-top:1px solid rgba(255,255,255,.08);font-size:.72rem;color:#7fa891;line-height:1.5}

.main{flex:1;margin-left:270px;min-width:0;display:flex;flex-direction:column}
.topbar{position:sticky;top:0;z-index:40;background:rgba(247,245,239,.86);backdrop-filter:blur(12px);border-bottom:1px solid var(--line);padding:0 34px;height:66px;display:flex;align-items:center;gap:18px}
.hamburger{display:none;background:none;border:1px solid var(--line);border-radius:9px;width:40px;height:40px;font-size:1.2rem;cursor:pointer;color:var(--ink)}
.crumbs{font-size:.82rem;color:var(--muted);display:flex;align-items:center;gap:8px}
.crumbs b{color:var(--ink);font-weight:600}
.topbar .spacer{flex:1}
.badge-live{display:inline-flex;align-items:center;gap:7px;font-size:.74rem;font-weight:600;color:var(--green-700);background:var(--green-100);padding:6px 12px;border-radius:999px}
.badge-live .dot{width:7px;height:7px;border-radius:50%;background:var(--green-500);box-shadow:0 0 0 3px rgba(63,157,107,.25);animation:pulse 2s infinite}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}

.content{padding:34px;max-width:1240px;width:100%;margin:0 auto;flex:1}
.screen{animation:fade .35s ease}
@keyframes fade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}

/* ---------- Typography helpers ---------- */
.eyebrow{font-size:.72rem;letter-spacing:.18em;text-transform:uppercase;color:var(--tomato);font-weight:700;margin-bottom:10px}
.page-title{font-size:2.1rem;margin-bottom:8px;color:var(--green-900)}
.page-lead{color:var(--ink-soft);font-size:1.02rem;max-width:760px;margin-bottom:28px}
.section-h{font-size:1.35rem;margin:34px 0 16px;color:var(--green-900);display:flex;align-items:center;gap:10px}
.section-h::before{content:"";width:4px;height:22px;background:var(--tomato);border-radius:2px}

/* ---------- Cards & grid ---------- */
.grid{display:grid;gap:18px}
.g2{grid-template-columns:repeat(2,1fr)}
.g3{grid-template-columns:repeat(3,1fr)}
.g4{grid-template-columns:repeat(4,1fr)}
.card{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:22px;box-shadow:var(--shadow)}
.card.pad-lg{padding:28px}
.metric{position:relative;overflow:hidden}
.metric .label{font-size:.78rem;color:var(--muted);font-weight:600;text-transform:uppercase;letter-spacing:.06em;margin-bottom:10px}
.metric .value{font-family:'Fraunces',serif;font-size:1.9rem;font-weight:600;color:var(--green-800);line-height:1}
.metric .value small{font-size:.9rem;color:var(--muted);font-weight:500}
.metric .delta{font-size:.78rem;margin-top:8px;color:var(--green-600);font-weight:600}
.metric .accent-bar{position:absolute;left:0;top:0;bottom:0;width:4px;background:var(--green-500)}
.metric.tomato .accent-bar{background:var(--tomato)}
.metric.tomato .value{color:var(--tomato-dark)}
.metric.amber .accent-bar{background:var(--amber)}
.metric.amber .value{color:var(--amber)}

/* ---------- Hero ---------- */
.hero{background:linear-gradient(150deg,var(--green-900),var(--green-700));border-radius:22px;padding:44px;color:#eaf5ee;position:relative;overflow:hidden;margin-bottom:26px}
.hero::after{content:"";position:absolute;right:-80px;top:-80px;width:340px;height:340px;border-radius:50%;background:radial-gradient(circle,rgba(63,157,107,.35),transparent 70%)}
.hero .eyebrow{color:#8fd6ac}
.hero h2{font-size:2.5rem;color:#fff;max-width:720px;margin-bottom:16px}
.hero p{max-width:640px;color:#c6e0d2;font-size:1.05rem}
.hero .chips{display:flex;flex-wrap:wrap;gap:10px;margin-top:24px}
.hero .chip{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.16);padding:7px 14px;border-radius:999px;font-size:.8rem;font-weight:500}

/* ---------- Tabs ---------- */
.tabs{display:flex;gap:6px;border-bottom:1px solid var(--line);margin-bottom:22px;overflow-x:auto}
.tabs button{background:none;border:none;font-family:inherit;font-size:.9rem;font-weight:600;color:var(--muted);padding:12px 16px;cursor:pointer;border-bottom:2.5px solid transparent;white-space:nowrap;transition:.15s}
.tabs button:hover{color:var(--ink)}
.tabs button.active{color:var(--green-700);border-bottom-color:var(--tomato)}

/* ---------- Tables ---------- */
.table-wrap{overflow-x:auto;border-radius:12px;border:1px solid var(--line)}
table{width:100%;border-collapse:collapse;font-size:.9rem;background:var(--card)}
th,td{padding:13px 16px;text-align:left;border-bottom:1px solid var(--line)}
th{background:var(--green-50);font-weight:600;color:var(--green-800);font-size:.78rem;text-transform:uppercase;letter-spacing:.05em}
tbody tr:last-child td{border-bottom:none}
tbody tr:hover{background:var(--green-50)}
td.num,th.num{text-align:right;font-family:'JetBrains Mono',monospace;font-size:.85rem}
.pos{color:var(--green-600);font-weight:600}
.neg{color:var(--tomato);font-weight:600}

/* ---------- Charts ---------- */
.chart-box{position:relative;height:300px}
.chart-box.sm{height:240px}

/* ---------- Lists / flow ---------- */
.flow{display:flex;flex-direction:column;gap:0}
.flow-step{display:flex;gap:18px;position:relative;padding-bottom:26px}
.flow-step:last-child{padding-bottom:0}
.flow-step .node{width:44px;height:44px;flex-shrink:0;border-radius:12px;background:var(--green-100);color:var(--green-700);display:grid;place-items:center;font-weight:700;font-size:1.1rem;z-index:1}
.flow-step:not(:last-child)::before{content:"";position:absolute;left:21px;top:44px;bottom:0;width:2px;background:var(--line)}
.flow-step .body h4{font-size:1.02rem;margin-bottom:4px;color:var(--green-900)}
.flow-step .body p{font-size:.9rem;color:var(--ink-soft)}

.pill{display:inline-block;padding:4px 11px;border-radius:999px;font-size:.74rem;font-weight:600}
.pill.green{background:var(--green-100);color:var(--green-700)}
.pill.tomato{background:var(--tomato-soft);color:var(--tomato-dark)}
.pill.amber{background:var(--amber-soft);color:var(--amber)}

/* ---------- Forms ---------- */
.form-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:16px}
.field{display:flex;flex-direction:column;gap:6px}
.field label{font-size:.82rem;font-weight:600;color:var(--ink-soft)}
.field input,.field select{font-family:inherit;font-size:.95rem;padding:11px 13px;border:1.5px solid var(--line);border-radius:10px;background:#fff;color:var(--ink);transition:.15s;width:100%}
.field input:focus,.field select:focus{outline:none;border-color:var(--green-500);box-shadow:0 0 0 3px rgba(63,157,107,.15)}
.field input.err{border-color:var(--tomato);box-shadow:0 0 0 3px rgba(214,69,51,.12)}
.field .hint{font-size:.74rem;color:var(--muted)}
.field .errmsg{font-size:.76rem;color:var(--tomato);font-weight:600;display:none}
.field.invalid .errmsg{display:block}
.btn{font-family:inherit;font-size:.9rem;font-weight:600;padding:11px 20px;border-radius:10px;border:none;cursor:pointer;transition:.16s;display:inline-flex;align-items:center;gap:8px}
.btn-primary{background:var(--green-700);color:#fff}
.btn-primary:hover{background:var(--green-800)}
.btn-ghost{background:transparent;border:1.5px solid var(--line);color:var(--ink-soft)}
.btn-ghost:hover{border-color:var(--green-500);color:var(--green-700)}
.btn-tomato{background:var(--tomato);color:#fff}
.btn-tomato:hover{background:var(--tomato-dark)}
.form-actions{display:flex;gap:10px;margin-top:22px;flex-wrap:wrap}
.result-panel{background:var(--green-50);border:1px solid var(--green-100);border-radius:14px;padding:22px;margin-top:22px}
.result-panel h4{color:var(--green-800);margin-bottom:14px;font-size:1.1rem}
.result-row{display:flex;justify-content:space-between;padding:9px 0;border-bottom:1px dashed var(--line);font-size:.92rem}
.result-row:last-child{border-bottom:none}
.result-row b{font-family:'JetBrains Mono',monospace;color:var(--green-800)}

/* ---------- Code block ---------- */
.code{background:var(--green-900);color:#cfe6d8;border-radius:12px;padding:20px;font-family:'JetBrains Mono',monospace;font-size:.82rem;line-height:1.7;overflow-x:auto}
.code .kw{color:#7fd6a4}.code .str{color:#e8b96a}.code .cm{color:#6f9a83}.code .fn{color:#8fc7ff}

/* ---------- Misc ---------- */
.note{background:var(--amber-soft);border-left:4px solid var(--amber);padding:16px 20px;border-radius:0 10px 10px 0;font-size:.9rem;color:#6b4e12;margin:18px 0}
.quote{font-family:'Fraunces',serif;font-size:1.15rem;font-style:italic;color:var(--green-800);border-left:4px solid var(--tomato);padding-left:20px;margin:20px 0;line-height:1.5}
.tag-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
.tag{font-size:.76rem;background:var(--green-50);border:1px solid var(--line);color:var(--ink-soft);padding:5px 12px;border-radius:8px;font-weight:500}
.arch-layer{border:1.5px solid var(--line);border-radius:12px;padding:16px 18px;margin-bottom:12px;background:#fff}
.arch-layer .lh{display:flex;align-items:center;gap:10px;margin-bottom:6px}
.arch-layer .lh .n{width:26px;height:26px;border-radius:7px;background:var(--green-700);color:#fff;display:grid;place-items:center;font-size:.8rem;font-weight:700}
.arch-layer .lh h4{font-size:1rem;color:var(--green-900)}
.arch-layer p{font-size:.86rem;color:var(--ink-soft)}
.arch-layer code{font-family:'JetBrains Mono',monospace;font-size:.8rem;background:var(--green-50);padding:2px 6px;border-radius:5px;color:var(--green-700)}

.overlay{display:none;position:fixed;inset:0;background:rgba(15,46,34,.5);z-index:55}
.overlay.show{display:block}

@media(max-width:1024px){
  .g4{grid-template-columns:repeat(2,1fr)}
  .g3{grid-template-columns:repeat(2,1fr)}
}
@media(max-width:860px){
  .sidebar{transform:translateX(-100%)}
  .sidebar.open{transform:none}
  .main{margin-left:0}
  .hamburger{display:grid;place-items:center}
  .content{padding:22px 18px}
  .topbar{padding:0 18px}
  .hero{padding:30px 24px}
  .hero h2{font-size:1.9rem}
  .page-title{font-size:1.6rem}
  .g2,.g3,.g4{grid-template-columns:1fr}
  .form-grid{grid-template-columns:1fr}
}
@media(max-width:520px){
  .hero h2{font-size:1.55rem}
  .metric .value{font-size:1.6rem}
  .crumbs{display:none}
}

/* ============ RASTREABILIDADE / LOTES ============ */
.lote-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.lote-card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:18px;cursor:pointer;transition:.18s;position:relative;overflow:hidden}
.lote-card:hover{transform:translateY(-3px);box-shadow:0 12px 28px -14px rgba(20,40,30,.3);border-color:var(--green-500)}
.lote-card.sel{border-color:var(--green-600);box-shadow:0 0 0 3px rgba(63,157,107,.15)}
.lote-card .lc-top{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:10px}
.lote-card .lc-id{font-family:'JetBrains Mono',monospace;font-size:.82rem;font-weight:600;color:var(--green-800)}
.lote-card h4{font-size:1rem;color:var(--green-900);margin-bottom:4px}
.lote-card .lc-meta{font-size:.8rem;color:var(--muted);line-height:1.5}
.lote-card .lc-foot{display:flex;justify-content:space-between;align-items:center;margin-top:12px;padding-top:12px;border-top:1px dashed var(--line);font-size:.78rem}
.lote-card .lc-foot b{color:var(--green-700)}

.qr-panel{display:grid;grid-template-columns:220px 1fr;gap:26px;align-items:start}
.qr-box{background:#fff;border:1px solid var(--line);border-radius:16px;padding:16px;text-align:center;box-shadow:var(--shadow)}
.qr-box .qr-svg{width:100%;aspect-ratio:1;display:block}
.qr-box .qr-cap{font-family:'JetBrains Mono',monospace;font-size:.72rem;color:var(--muted);margin-top:10px;word-break:break-all}
.qr-box .qr-selo{margin-top:10px;font-size:.72rem;font-weight:700;color:var(--green-700);background:var(--green-100);padding:5px 10px;border-radius:999px;display:inline-block}

.detail-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:0 26px}
.detail-grid .result-row{font-size:.88rem}

/* Timeline de práticas */
.timeline{position:relative;padding-left:26px;margin-top:6px}
.timeline::before{content:"";position:absolute;left:7px;top:6px;bottom:6px;width:2px;background:var(--line)}
.tl-item{position:relative;padding-bottom:20px}
.tl-item:last-child{padding-bottom:0}
.tl-item::before{content:"";position:absolute;left:-24px;top:4px;width:12px;height:12px;border-radius:50%;background:var(--green-500);border:2px solid #fff;box-shadow:0 0 0 2px var(--green-100)}
.tl-item .tl-date{font-family:'JetBrains Mono',monospace;font-size:.72rem;color:var(--tomato);font-weight:600;margin-bottom:2px}
.tl-item h5{font-size:.92rem;color:var(--green-900);margin-bottom:3px;font-family:'Inter',sans-serif;font-weight:600}
.tl-item p{font-size:.84rem;color:var(--ink-soft);line-height:1.5}
.tl-item .tl-tag{font-size:.68rem;background:var(--green-50);border:1px solid var(--line);color:var(--green-700);padding:2px 8px;border-radius:6px;margin-left:6px;font-weight:600}

/* Etapas da cadeia */
.etapas{display:flex;flex-direction:column;gap:0}
.etapa{display:flex;gap:14px;align-items:flex-start;padding:12px 0;border-bottom:1px dashed var(--line)}
.etapa:last-child{border-bottom:none}
.etapa .st{width:26px;height:26px;border-radius:50%;flex-shrink:0;display:grid;place-items:center;font-size:.8rem;font-weight:700;color:#fff}
.etapa .st.concluida{background:var(--green-500)}
.etapa .st.andamento{background:var(--amber)}
.etapa .st.pendente{background:#c3ccc6}
.etapa .et-body h5{font-size:.9rem;color:var(--green-900);font-family:'Inter',sans-serif;font-weight:600;margin-bottom:1px}
.etapa .et-body p{font-size:.8rem;color:var(--muted)}

/* Monte Carlo */
.mc-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:18px}
.mc-stat{background:var(--green-50);border:1px solid var(--green-100);border-radius:12px;padding:14px}
.mc-stat .l{font-size:.7rem;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);font-weight:600;margin-bottom:5px}
.mc-stat .v{font-family:'Fraunces',serif;font-size:1.25rem;font-weight:600;color:var(--green-800)}
.mc-stat .v small{font-size:.72rem;color:var(--muted)}
.mc-tabs{display:flex;gap:6px;margin-bottom:14px;flex-wrap:wrap}
.mc-tabs button{font-family:inherit;font-size:.8rem;font-weight:600;padding:7px 14px;border-radius:999px;border:1.5px solid var(--line);background:#fff;color:var(--ink-soft);cursor:pointer;transition:.15s}
.mc-tabs button.active{background:var(--green-700);color:#fff;border-color:var(--green-700)}

/* React banner */
.react-banner{background:linear-gradient(135deg,#0b1f2e,#123a4d);border-radius:18px;padding:30px;color:#dbeef7;display:flex;align-items:center;gap:24px;flex-wrap:wrap;margin-bottom:24px}
.react-banner .rb-icon{width:56px;height:56px;border-radius:14px;background:rgba(97,218,251,.15);display:grid;place-items:center;font-size:1.8rem;flex-shrink:0}
.react-banner h3{color:#fff;font-size:1.3rem;margin-bottom:4px}
.react-banner p{font-size:.9rem;color:#a9c9d8;max-width:560px}
.react-banner .btn{margin-left:auto}

@media(max-width:1024px){.lote-grid{grid-template-columns:repeat(2,1fr)}.mc-stats{grid-template-columns:repeat(2,1fr)}}
@media(max-width:860px){.lote-grid{grid-template-columns:1fr}.qr-panel{grid-template-columns:1fr}.detail-grid{grid-template-columns:1fr}.react-banner .btn{margin-left:0}}
