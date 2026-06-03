import { useState, useEffect, useRef } from "react";

const STYLE = `
  @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;600;700;800;900&family=Barlow:wght@300;400;500;600&family=Share+Tech+Mono&display=swap');

  :root {
    --bg: #080a0f;
    --bg2: #0d1117;
    --bg3: #111820;
    --surface: #141c26;
    --surface2: #1a2436;
    --border: #1e2d40;
    --border2: #253344;
    --accent: #00e5ff;
    --accent2: #ff3d6b;
    --accent3: #ffd600;
    --green: #00ff88;
    --text: #e8f4ff;
    --text2: #8ba8c4;
    --text3: #4a6480;
    --glow: 0 0 24px rgba(0,229,255,0.25);
    --glow2: 0 0 24px rgba(255,61,107,0.25);
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'Barlow', sans-serif;
    background: var(--bg);
    color: var(--text);
    overflow-x: hidden;
  }

  .scanline {
    position: fixed; inset: 0; pointer-events: none; z-index: 9999;
    background: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px);
  }

  .noise {
    position: fixed; inset: 0; pointer-events: none; z-index: 9998; opacity: 0.025;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  }

  /* NAV */
  .nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    background: rgba(8,10,15,0.92); backdrop-filter: blur(20px);
    border-bottom: 1px solid var(--border);
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 32px; height: 64px;
  }
  .nav-logo {
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 900; font-size: 22px; letter-spacing: 0.05em;
    display: flex; align-items: center; gap: 8px;
  }
  .nav-logo span { color: var(--accent); }
  .nav-logo .ai-badge {
    background: var(--accent); color: var(--bg);
    font-size: 10px; font-weight: 800; padding: 2px 6px; border-radius: 3px;
    letter-spacing: 0.1em;
  }
  .nav-links { display: flex; gap: 4px; }
  .nav-link {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 13px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase;
    padding: 6px 14px; border-radius: 4px; cursor: pointer;
    color: var(--text2); transition: all 0.2s; border: none; background: none;
  }
  .nav-link:hover, .nav-link.active { color: var(--accent); background: rgba(0,229,255,0.08); }
  .nav-cta {
    background: var(--accent); color: var(--bg);
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 800; font-size: 13px; letter-spacing: 0.1em; text-transform: uppercase;
    padding: 8px 20px; border-radius: 4px; cursor: pointer; border: none;
    transition: all 0.2s;
  }
  .nav-cta:hover { background: #33ecff; box-shadow: 0 0 20px rgba(0,229,255,0.4); }

  /* HERO */
  .hero {
    min-height: 100vh; padding: 120px 32px 80px;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    position: relative; overflow: hidden; text-align: center;
  }
  .hero-grid {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(rgba(0,229,255,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0,229,255,0.04) 1px, transparent 1px);
    background-size: 60px 60px;
    mask-image: radial-gradient(ellipse 80% 60% at 50% 50%, black 0%, transparent 100%);
  }
  .hero-glow {
    position: absolute; width: 800px; height: 400px; border-radius: 50%;
    background: radial-gradient(ellipse, rgba(0,229,255,0.08) 0%, transparent 70%);
    top: 20%; left: 50%; transform: translateX(-50%); pointer-events: none;
  }
  .hero-glow2 {
    position: absolute; width: 600px; height: 300px; border-radius: 50%;
    background: radial-gradient(ellipse, rgba(255,61,107,0.06) 0%, transparent 70%);
    bottom: 20%; left: 30%; pointer-events: none;
  }
  .hero-tag {
    font-family: 'Share Tech Mono', monospace;
    font-size: 11px; color: var(--accent); letter-spacing: 0.2em; text-transform: uppercase;
    border: 1px solid rgba(0,229,255,0.3); padding: 6px 16px; border-radius: 2px;
    margin-bottom: 28px; display: inline-block;
    animation: fadeUp 0.6s ease both;
  }
  .hero-title {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: clamp(52px, 10vw, 110px); font-weight: 900; line-height: 0.92;
    letter-spacing: -0.01em; text-transform: uppercase;
    animation: fadeUp 0.6s 0.1s ease both;
  }
  .hero-title .line2 { color: var(--accent); }
  .hero-title .line3 {
    -webkit-text-stroke: 1px rgba(255,255,255,0.2); color: transparent;
    font-size: clamp(40px, 8vw, 88px);
  }
  .hero-sub {
    font-size: 18px; color: var(--text2); font-weight: 300; max-width: 560px;
    line-height: 1.6; margin: 28px auto 40px;
    animation: fadeUp 0.6s 0.2s ease both;
  }
  .hero-actions {
    display: flex; gap: 16px; justify-content: center; flex-wrap: wrap;
    animation: fadeUp 0.6s 0.3s ease both;
  }
  .btn-primary {
    background: var(--accent); color: var(--bg);
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 800; font-size: 15px; letter-spacing: 0.1em; text-transform: uppercase;
    padding: 14px 36px; border-radius: 4px; cursor: pointer; border: none;
    transition: all 0.2s; position: relative; overflow: hidden;
  }
  .btn-primary:hover { box-shadow: 0 0 30px rgba(0,229,255,0.5); transform: translateY(-1px); }
  .btn-secondary {
    background: transparent; color: var(--text);
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 700; font-size: 15px; letter-spacing: 0.1em; text-transform: uppercase;
    padding: 14px 36px; border-radius: 4px; cursor: pointer;
    border: 1px solid var(--border2); transition: all 0.2s;
  }
  .btn-secondary:hover { border-color: var(--accent); color: var(--accent); background: rgba(0,229,255,0.05); }
  .hero-stats {
    display: flex; gap: 48px; margin-top: 60px; justify-content: center;
    animation: fadeUp 0.6s 0.4s ease both;
  }
  .hero-stat { text-align: center; }
  .hero-stat-num {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 36px; font-weight: 900; color: var(--accent); line-height: 1;
  }
  .hero-stat-label { font-size: 12px; color: var(--text3); letter-spacing: 0.1em; text-transform: uppercase; margin-top: 4px; }

  /* SECTION */
  .section { padding: 80px 32px; max-width: 1280px; margin: 0 auto; }
  .section-label {
    font-family: 'Share Tech Mono', monospace;
    font-size: 11px; color: var(--accent); letter-spacing: 0.2em; text-transform: uppercase;
    margin-bottom: 12px;
  }
  .section-title {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: clamp(32px, 5vw, 52px); font-weight: 900; text-transform: uppercase;
    line-height: 1; margin-bottom: 48px;
  }
  .section-title em { color: var(--accent); font-style: normal; }

  /* BUILDER */
  .builder-grid {
    display: grid; grid-template-columns: 1fr 1fr; gap: 2px;
    background: var(--border); border-radius: 8px; overflow: hidden;
  }
  .builder-left { background: var(--surface); padding: 40px; }
  .builder-right { background: var(--surface2); padding: 40px; position: relative; overflow: hidden; }
  .builder-right::before {
    content: ''; position: absolute; inset: 0;
    background: radial-gradient(ellipse at 80% 20%, rgba(0,229,255,0.06) 0%, transparent 60%);
  }
  .form-group { margin-bottom: 24px; }
  .form-label {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 11px; font-weight: 700; letter-spacing: 0.15em; text-transform: uppercase;
    color: var(--text3); margin-bottom: 8px; display: block;
  }
  .form-select, .form-input {
    width: 100%; background: var(--bg2); border: 1px solid var(--border2);
    color: var(--text); font-family: 'Barlow', sans-serif; font-size: 15px;
    padding: 11px 14px; border-radius: 4px; outline: none;
    transition: border-color 0.2s; appearance: none;
  }
  .form-select:focus, .form-input:focus { border-color: var(--accent); }
  .game-tags { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
  .game-tag {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 12px; font-weight: 700; letter-spacing: 0.05em;
    padding: 5px 12px; border-radius: 3px; cursor: pointer;
    border: 1px solid var(--border2); color: var(--text2);
    transition: all 0.15s; background: var(--bg2);
  }
  .game-tag.selected { border-color: var(--accent); color: var(--accent); background: rgba(0,229,255,0.08); }
  .budget-slider { width: 100%; accent-color: var(--accent); margin-top: 8px; }
  .budget-display {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 28px; font-weight: 900; color: var(--accent); margin-top: 6px;
  }

  /* RESULT CARD */
  .result-section { margin-top: 8px; }
  .result-header {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 13px; font-weight: 700; letter-spacing: 0.15em; text-transform: uppercase;
    color: var(--text3); margin-bottom: 16px; padding-bottom: 8px;
    border-bottom: 1px solid var(--border);
  }
  .component-row {
    display: flex; align-items: center; justify-content: space-between;
    padding: 10px 0; border-bottom: 1px solid rgba(30,45,64,0.5);
  }
  .component-type {
    font-family: 'Share Tech Mono', monospace;
    font-size: 10px; color: var(--text3); letter-spacing: 0.1em;
    text-transform: uppercase; width: 48px; flex-shrink: 0;
  }
  .component-name { font-size: 14px; font-weight: 500; color: var(--text); flex: 1; padding: 0 12px; }
  .component-price { font-family: 'Barlow Condensed', sans-serif; font-size: 15px; font-weight: 700; color: var(--accent3); }
  .fps-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 20px 0; }
  .fps-card {
    background: var(--bg2); border: 1px solid var(--border); border-radius: 4px;
    padding: 12px; text-align: center;
  }
  .fps-game { font-size: 11px; color: var(--text3); margin-bottom: 4px; }
  .fps-num {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 28px; font-weight: 900; color: var(--green); line-height: 1;
  }
  .fps-unit { font-size: 11px; color: var(--text3); }
  .score-bar-wrap { margin: 20px 0; }
  .score-bar-label {
    display: flex; justify-content: space-between;
    font-size: 12px; color: var(--text2); margin-bottom: 6px;
  }
  .score-bar-track {
    height: 4px; background: var(--border); border-radius: 2px; overflow: hidden;
  }
  .score-bar-fill {
    height: 100%; border-radius: 2px;
    background: linear-gradient(90deg, var(--accent), var(--green));
    transition: width 0.8s cubic-bezier(0.16,1,0.3,1);
  }
  .value-score-big {
    text-align: center; padding: 20px;
    border: 1px solid rgba(0,229,255,0.2); border-radius: 6px;
    background: rgba(0,229,255,0.04); margin-top: 16px;
  }
  .value-score-num {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 64px; font-weight: 900; color: var(--accent); line-height: 1;
  }
  .value-score-label { font-size: 12px; color: var(--text3); letter-spacing: 0.1em; text-transform: uppercase; }
  .generate-btn {
    width: 100%; background: linear-gradient(135deg, var(--accent), #0099bb);
    color: var(--bg); font-family: 'Barlow Condensed', sans-serif;
    font-weight: 900; font-size: 16px; letter-spacing: 0.12em; text-transform: uppercase;
    padding: 16px; border-radius: 4px; cursor: pointer; border: none;
    transition: all 0.2s; margin-top: 8px;
  }
  .generate-btn:hover { box-shadow: 0 0 30px rgba(0,229,255,0.4); transform: translateY(-1px); }
  .generating { animation: pulse 1s infinite; }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.6} }

  /* PS5 SECTION */
  .ps5-section {
    background: var(--surface); border-radius: 8px; overflow: hidden;
    border: 1px solid var(--border);
  }
  .ps5-header {
    background: linear-gradient(135deg, #1a0a1e, #0a0f1a);
    padding: 40px; border-bottom: 1px solid var(--border);
    display: flex; align-items: center; justify-content: space-between;
  }
  .ps5-title {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 42px; font-weight: 900; line-height: 1;
  }
  .ps5-title span { color: var(--accent2); }
  .ps5-body { padding: 40px; display: grid; grid-template-columns: 1fr 1fr; gap: 40px; }
  .ps5-result-card {
    background: var(--bg2); border-radius: 6px; padding: 24px;
    border: 1px solid var(--border2); text-align: center;
  }
  .ps5-verdict {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 48px; font-weight: 900; line-height: 1;
    margin: 8px 0;
  }
  .ps5-verdict.win { color: var(--green); }
  .ps5-verdict.lose { color: var(--accent2); }
  .ps5-margin { font-size: 14px; color: var(--text2); }
  .vs-bar { display: flex; height: 40px; border-radius: 4px; overflow: hidden; margin: 16px 0; }
  .vs-bar-pc { background: var(--accent); display: flex; align-items: center; justify-content: center; font-family: 'Barlow Condensed', sans-serif; font-size: 13px; font-weight: 800; color: var(--bg); }
  .vs-bar-ps5 { background: #1565c0; display: flex; align-items: center; justify-content: center; font-family: 'Barlow Condensed', sans-serif; font-size: 13px; font-weight: 800; color: white; }

  /* BUILD BATTLES */
  .battle-arena {
    background: var(--surface); border: 1px solid var(--border); border-radius: 8px;
    overflow: hidden;
  }
  .battle-header {
    background: linear-gradient(135deg, #1a0f08, #0a1018);
    padding: 28px 40px; border-bottom: 1px solid var(--border);
    display: flex; align-items: center; gap: 20px;
  }
  .battle-vs {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 32px; font-weight: 900; color: var(--accent2);
    flex-shrink: 0;
  }
  .battle-competitor {
    flex: 1; background: var(--bg2); border: 1px solid var(--border2);
    padding: 16px 20px; border-radius: 4px;
  }
  .battle-competitor-name {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 20px; font-weight: 800; letter-spacing: 0.02em;
  }
  .battle-competitor-sub { font-size: 12px; color: var(--text3); margin-top: 2px; }
  .battle-grid { display: grid; grid-template-columns: 1fr 1fr; }
  .battle-left { padding: 32px 40px; border-right: 1px solid var(--border); }
  .battle-right { padding: 32px 40px; }
  .battle-metric { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; }
  .battle-metric-label { font-size: 13px; color: var(--text3); width: 120px; flex-shrink: 0; }
  .battle-bars { flex: 1; display: flex; flex-direction: column; gap: 4px; }
  .battle-bar { height: 6px; border-radius: 3px; transition: width 0.6s; }
  .battle-bar-1 { background: var(--accent); }
  .battle-bar-2 { background: var(--accent2); }
  .battle-bar-val {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 14px; font-weight: 700; width: 48px; text-align: right;
  }
  .winner-banner {
    grid-column: 1 / -1; background: linear-gradient(135deg, rgba(0,229,255,0.08), rgba(0,255,136,0.05));
    border-top: 1px solid var(--border); padding: 24px 40px;
    display: flex; align-items: center; gap: 16px;
  }
  .winner-label { font-size: 12px; color: var(--text3); letter-spacing: 0.1em; text-transform: uppercase; }
  .winner-name {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 28px; font-weight: 900; color: var(--green);
  }
  .winner-reason { font-size: 13px; color: var(--text2); margin-top: 2px; }

  /* FEATURES GRID */
  .features-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 2px; background: var(--border); border-radius: 8px; overflow: hidden; }
  .feature-card {
    background: var(--surface); padding: 28px 32px;
    transition: background 0.2s;
  }
  .feature-card:hover { background: var(--surface2); }
  .feature-icon { font-size: 28px; margin-bottom: 14px; }
  .feature-title {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 18px; font-weight: 800; text-transform: uppercase;
    letter-spacing: 0.04em; margin-bottom: 8px;
  }
  .feature-desc { font-size: 13px; color: var(--text2); line-height: 1.6; }
  .feature-tag {
    display: inline-block; margin-top: 12px;
    font-family: 'Share Tech Mono', monospace; font-size: 10px;
    color: var(--accent); letter-spacing: 0.1em;
    border: 1px solid rgba(0,229,255,0.2); padding: 3px 8px; border-radius: 2px;
  }

  /* ROADMAP */
  .roadmap { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px; background: var(--border); border-radius: 8px; overflow: hidden; }
  .roadmap-phase { background: var(--surface); padding: 32px; }
  .phase-num {
    font-family: 'Share Tech Mono', monospace; font-size: 11px; color: var(--accent);
    letter-spacing: 0.2em; text-transform: uppercase; margin-bottom: 8px;
  }
  .phase-title {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 22px; font-weight: 800; text-transform: uppercase; margin-bottom: 6px;
  }
  .phase-timeline {
    font-size: 12px; color: var(--text3); margin-bottom: 20px;
    font-family: 'Share Tech Mono', monospace;
  }
  .phase-item {
    display: flex; gap: 10px; align-items: flex-start; margin-bottom: 10px;
  }
  .phase-bullet {
    width: 6px; height: 6px; border-radius: 50%; background: var(--accent);
    margin-top: 6px; flex-shrink: 0;
  }
  .phase-item-text { font-size: 13px; color: var(--text2); line-height: 1.5; }

  /* HARDWARE DB */
  .hw-table { width: 100%; border-collapse: collapse; }
  .hw-table th {
    font-family: 'Share Tech Mono', monospace; font-size: 10px; letter-spacing: 0.15em;
    text-transform: uppercase; color: var(--text3); text-align: left;
    padding: 12px 16px; border-bottom: 1px solid var(--border); background: var(--surface);
  }
  .hw-table td {
    padding: 12px 16px; border-bottom: 1px solid rgba(30,45,64,0.5);
    font-size: 13px; color: var(--text2);
  }
  .hw-table tr:hover td { background: rgba(255,255,255,0.02); }
  .hw-table .gpu-name { font-weight: 600; color: var(--text); }
  .tier-badge {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 11px; font-weight: 800; letter-spacing: 0.06em;
    padding: 2px 8px; border-radius: 2px;
  }
  .tier-S { background: rgba(255,214,0,0.15); color: var(--accent3); }
  .tier-A { background: rgba(0,229,255,0.12); color: var(--accent); }
  .tier-B { background: rgba(0,255,136,0.1); color: var(--green); }
  .tier-C { background: rgba(139,168,196,0.1); color: var(--text2); }
  .vram-bar { width: 60px; height: 4px; background: var(--border); border-radius: 2px; display: inline-block; vertical-align: middle; position: relative; }
  .vram-fill { height: 100%; border-radius: 2px; background: var(--accent); }

  /* UPGRADE SIMULATOR */
  .upgrade-sim {
    background: var(--surface); border: 1px solid var(--border); border-radius: 8px;
    padding: 40px; display: grid; grid-template-columns: 1fr 1fr; gap: 40px;
  }
  .upgrade-option {
    background: var(--bg2); border: 1px solid var(--border2); border-radius: 6px;
    padding: 20px; cursor: pointer; transition: all 0.2s; position: relative;
  }
  .upgrade-option:hover { border-color: var(--accent); }
  .upgrade-option.best-value { border-color: var(--accent3); }
  .upgrade-option.best-value::before {
    content: 'BEST VALUE';
    position: absolute; top: -10px; right: 12px;
    background: var(--accent3); color: var(--bg);
    font-family: 'Barlow Condensed', sans-serif; font-size: 10px; font-weight: 800;
    letter-spacing: 0.1em; padding: 2px 8px; border-radius: 2px;
  }
  .upgrade-title {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 17px; font-weight: 800; text-transform: uppercase;
    letter-spacing: 0.04em; margin-bottom: 6px;
  }
  .upgrade-item { font-size: 14px; color: var(--text); font-weight: 500; margin-bottom: 4px; }
  .upgrade-fps-gain {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 28px; font-weight: 900; color: var(--green);
    margin: 12px 0 4px;
  }
  .upgrade-cost { font-size: 13px; color: var(--accent3); }

  /* TECH ARCH */
  .arch-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2px; background: var(--border); border-radius: 8px; overflow: hidden; }
  .arch-col { background: var(--surface); padding: 28px 24px; }
  .arch-col-title {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 14px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.08em;
    color: var(--accent); margin-bottom: 16px; padding-bottom: 10px;
    border-bottom: 1px solid var(--border);
  }
  .arch-item {
    font-family: 'Share Tech Mono', monospace;
    font-size: 11px; color: var(--text2); padding: 4px 0;
    border-bottom: 1px dotted rgba(30,45,64,0.8);
  }

  /* MONETIZATION */
  .mono-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
  .mono-card {
    background: var(--surface); border: 1px solid var(--border); border-radius: 6px;
    padding: 24px;
  }
  .mono-icon { font-size: 24px; margin-bottom: 10px; }
  .mono-title {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 17px; font-weight: 800; text-transform: uppercase; margin-bottom: 6px;
  }
  .mono-desc { font-size: 13px; color: var(--text2); line-height: 1.5; margin-bottom: 10px; }
  .mono-est {
    font-family: 'Share Tech Mono', monospace;
    font-size: 12px; color: var(--green);
  }

  /* FOOTER */
  .footer {
    border-top: 1px solid var(--border); padding: 48px 32px;
    display: flex; align-items: center; justify-content: space-between;
    background: var(--bg2);
  }
  .footer-logo {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 24px; font-weight: 900; letter-spacing: 0.05em;
  }
  .footer-logo span { color: var(--accent); }
  .footer-copy { font-size: 13px; color: var(--text3); }
  .footer-links { display: flex; gap: 20px; }
  .footer-link { font-size: 12px; color: var(--text3); cursor: pointer; transition: color 0.2s; }
  .footer-link:hover { color: var(--accent); }

  /* SEO SECTION */
  .seo-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 8px; }
  .seo-page {
    background: var(--surface); border: 1px solid var(--border); border-radius: 4px;
    padding: 12px 16px; font-size: 12px; color: var(--text2);
    cursor: pointer; transition: all 0.15s;
  }
  .seo-page:hover { border-color: var(--accent); color: var(--accent); }
  .seo-page .seo-vol {
    font-family: 'Share Tech Mono', monospace; font-size: 10px; color: var(--text3); margin-top: 3px;
  }

  /* DIVIDER */
  .section-divider {
    height: 1px; background: linear-gradient(90deg, transparent, var(--border), transparent);
    margin: 0 32px;
  }

  /* TABS */
  .tabs { display: flex; gap: 2px; background: var(--border); border-radius: 6px; overflow: hidden; margin-bottom: 24px; }
  .tab {
    flex: 1; padding: 10px 16px;
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 13px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;
    cursor: pointer; border: none; transition: all 0.15s;
    background: var(--surface); color: var(--text3);
  }
  .tab.active { background: var(--accent); color: var(--bg); }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes slideIn {
    from { opacity: 0; transform: translateX(-10px); }
    to { opacity: 1; transform: translateX(0); }
  }
`;

const GAMES = ["Fortnite","FC 26","Valorant","CS2","Minecraft","GTA VI","CoD","Marvel Rivals","Roblox","Cyberpunk"];
const RESOLUTIONS = ["1080p","1440p","4K"];
const FPS_TARGETS = ["60 FPS","144 FPS","240 FPS"];

const GPU_DB = [
  { name:"RTX 5090", tier:"S", vram:32, fps1080:420, fps1440:310, fps4k:180, price:2199, tdp:600, score:96 },
  { name:"RTX 5080", tier:"S", vram:16, fps1080:310, fps1440:230, fps4k:130, price:1199, tdp:360, score:91 },
  { name:"RTX 5070 Ti", tier:"A", vram:16, fps1080:270, fps1440:200, fps4k:110, price:849, tdp:300, score:88 },
  { name:"RTX 5070", tier:"A", vram:12, fps1080:230, fps1440:170, fps4k:90, price:599, tdp:250, score:85 },
  { name:"RX 9070 XT", tier:"A", vram:16, fps1080:240, fps1440:175, fps4k:95, price:649, tdp:304, score:84 },
  { name:"RX 9070", tier:"A", vram:16, fps1080:210, fps1440:155, fps4k:82, price:549, tdp:220, score:83 },
  { name:"RTX 4070 Super", tier:"B", vram:12, fps1080:200, fps1440:148, fps4k:78, price:449, tdp:220, score:80 },
  { name:"RX 7900 XTX", tier:"B", vram:24, fps1080:290, fps1440:215, fps4k:120, price:699, tdp:355, score:78 },
  { name:"Arc B580", tier:"B", vram:12, fps1080:165, fps1440:120, fps4k:60, price:249, tdp:190, score:75 },
  { name:"RTX 4060", tier:"C", vram:8, fps1080:145, fps1440:105, fps4k:55, price:299, tdp:115, score:70 },
];

function BuilderSection() {
  const [games, setGames] = useState(["Fortnite","Valorant"]);
  const [budget, setBudget] = useState(2500);
  const [resolution, setResolution] = useState("1440p");
  const [fps, setFps] = useState("144 FPS");
  const [generated, setGenerated] = useState(false);
  const [loading, setLoading] = useState(false);

  const builds = {
    low: { gpu:"RX 7600", cpu:"Ryzen 5 5600", ram:"16GB DDR4-3600", ssd:"1TB NVMe", mobo:"B550M", psu:"650W 80+ Gold", total:1100, fps:{ Fortnite:180, Valorant:240, CS2:200, Minecraft:350 }, value:88 },
    mid: { gpu:"RTX 4070 Super", cpu:"Ryzen 7 7700X", ram:"32GB DDR5-6000", ssd:"2TB NVMe", mobo:"X670", psu:"750W 80+ Gold", total:2400, fps:{ Fortnite:260, Valorant:400, CS2:300, Minecraft:999 }, value:84 },
    high: { gpu:"RTX 5080", cpu:"Ryzen 9 9900X", ram:"32GB DDR5-6400", ssd:"2TB Gen5 NVMe", mobo:"X870E", psu:"850W 80+ Platinum", total:3800, fps:{ Fortnite:420, Valorant:600, CS2:500, Minecraft:999 }, value:76 },
  };
  const build = budget < 1500 ? builds.low : budget < 3000 ? builds.mid : builds.high;

  const doGenerate = () => {
    setLoading(true); setGenerated(false);
    setTimeout(() => { setLoading(false); setGenerated(true); }, 1400);
  };

  const selGames = games.slice(0,4);

  return (
    <div className="builder-grid">
      <div className="builder-left">
        <div style={{marginBottom:28}}>
          <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:22,fontWeight:900,textTransform:"uppercase",marginBottom:4}}>Game-First Builder</div>
          <div style={{fontSize:13,color:"var(--text2)"}}>Tell us what you play. We'll handle the hardware.</div>
        </div>

        <div className="form-group">
          <label className="form-label">Select Your Games</label>
          <div className="game-tags">
            {GAMES.map(g => (
              <div key={g} className={`game-tag ${games.includes(g)?"selected":""}`}
                onClick={() => setGames(prev => prev.includes(g) ? prev.filter(x=>x!==g) : [...prev,g])}>
                {g}
              </div>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Target FPS</label>
          <div style={{display:"flex",gap:8}}>
            {FPS_TARGETS.map(f => (
              <div key={f} className={`game-tag ${fps===f?"selected":""}`} style={{flex:1,textAlign:"center"}}
                onClick={() => setFps(f)}>{f}</div>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Resolution</label>
          <div style={{display:"flex",gap:8}}>
            {RESOLUTIONS.map(r => (
              <div key={r} className={`game-tag ${resolution===r?"selected":""}`} style={{flex:1,textAlign:"center"}}
                onClick={() => setResolution(r)}>{r}</div>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Budget (AED)</label>
          <input type="range" className="budget-slider" min={800} max={8000} step={100}
            value={budget} onChange={e=>setBudget(+e.target.value)} />
          <div className="budget-display">AED {budget.toLocaleString()}</div>
        </div>

        <div className="form-group">
          <label className="form-label">Region</label>
          <select className="form-select">
            <option>🇦🇪 UAE</option><option>🇸🇦 Saudi Arabia</option>
            <option>🇺🇸 United States</option><option>🇬🇧 United Kingdom</option>
          </select>
        </div>

        <button className={`generate-btn ${loading?"generating":""}`} onClick={doGenerate}>
          {loading ? "⚡ Analyzing 847 Components..." : "⚡ Generate My Build"}
        </button>
      </div>

      <div className="builder-right">
        {!generated && !loading && (
          <div style={{height:"100%",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",opacity:0.4,textAlign:"center"}}>
            <div style={{fontSize:48,marginBottom:12}}>🎮</div>
            <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:18,fontWeight:800,textTransform:"uppercase",letterSpacing:"0.05em"}}>Your build will appear here</div>
            <div style={{fontSize:13,color:"var(--text3)",marginTop:8}}>Select your preferences and click generate</div>
          </div>
        )}
        {loading && (
          <div style={{height:"100%",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",textAlign:"center"}}>
            <div style={{width:60,height:60,border:"3px solid var(--border2)",borderTopColor:"var(--accent)",borderRadius:"50%",animation:"spin 0.8s linear infinite",marginBottom:20}}></div>
            <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
            <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:16,fontWeight:800,color:"var(--accent)",textTransform:"uppercase",letterSpacing:"0.1em"}}>
              AI is building your rig...
            </div>
            <div style={{fontSize:12,color:"var(--text3)",marginTop:8}}>Analyzing benchmarks, prices & compatibility</div>
          </div>
        )}
        {generated && (
          <div style={{animation:"slideIn 0.4s ease"}}>
            <div className="result-header">Recommended Build · {resolution} · {fps}</div>

            {[
              {type:"GPU", name:build.gpu, price:Math.round(build.total*0.38)},
              {type:"CPU", name:build.cpu, price:Math.round(build.total*0.19)},
              {type:"RAM", name:build.ram, price:Math.round(build.total*0.09)},
              {type:"SSD", name:build.ssd, price:Math.round(build.total*0.06)},
              {type:"MOBO", name:build.mobo, price:Math.round(build.total*0.14)},
              {type:"PSU", name:build.psu, price:Math.round(build.total*0.07)},
            ].map(c => (
              <div className="component-row" key={c.type}>
                <span className="component-type">{c.type}</span>
                <span className="component-name">{c.name}</span>
                <span className="component-price">AED {c.price.toLocaleString()}</span>
              </div>
            ))}

            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:16,paddingTop:12,borderTop:"1px solid var(--border)"}}>
              <span style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:13,fontWeight:700,color:"var(--text3)",textTransform:"uppercase",letterSpacing:"0.1em"}}>Total</span>
              <span style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:24,fontWeight:900,color:"var(--accent3)"}}>AED {build.total.toLocaleString()}</span>
            </div>

            <div className="fps-grid" style={{marginTop:20}}>
              {selGames.slice(0,4).map(g => (
                <div className="fps-card" key={g}>
                  <div className="fps-game">{g}</div>
                  <div className="fps-num">{build.fps[g] || Math.round(150+Math.random()*200)}</div>
                  <div className="fps-unit">avg fps</div>
                </div>
              ))}
            </div>

            {[
              {label:"Value Score", val:build.value, max:100},
              {label:"Future-Proof Score", val:72, max:100},
              {label:"Bottleneck Risk", val:12, max:100},
            ].map(s => (
              <div className="score-bar-wrap" key={s.label}>
                <div className="score-bar-label">
                  <span>{s.label}</span><span style={{color:"var(--accent)",fontFamily:"'Barlow Condensed',sans-serif",fontWeight:800}}>{s.val}/100</span>
                </div>
                <div className="score-bar-track">
                  <div className="score-bar-fill" style={{width:`${s.val}%`}} />
                </div>
              </div>
            ))}

            <div style={{display:"flex",gap:8,marginTop:16}}>
              <button className="btn-primary" style={{flex:1,padding:"10px"}}>Buy This Build</button>
              <button className="btn-secondary" style={{padding:"10px 16px"}}>Save</button>
              <button className="btn-secondary" style={{padding:"10px 16px"}}>Share</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function PS5Section() {
  const [budget, setBudget] = useState(2500);
  const ps5Price = 2199;
  const ps5ProPrice = 2999;
  const pcScore = Math.min(100, (budget / ps5Price) * 100);
  const beatsPs5 = budget > ps5Price;
  const beatsPs5Pro = budget > ps5ProPrice;
  const pct = Math.min(100, Math.round((budget / ps5Price) * 65));

  return (
    <div className="ps5-section">
      <div className="ps5-header">
        <div>
          <div className="ps5-title">Can Your Budget<br/><span>Beat a PS5?</span></div>
          <div style={{fontSize:13,color:"var(--text2)",marginTop:8}}>Find out if PC gaming is worth it at your price point</div>
        </div>
        <div style={{textAlign:"right"}}>
          <div style={{fontFamily:"'Share Tech Mono',monospace",fontSize:11,color:"var(--text3)",marginBottom:6}}>ADJUST BUDGET</div>
          <div className="budget-display" style={{fontSize:36}}>AED {budget.toLocaleString()}</div>
          <input type="range" className="budget-slider" min={500} max={6000} step={100}
            value={budget} onChange={e=>setBudget(+e.target.value)}
            style={{width:200,marginTop:8}} />
        </div>
      </div>

      <div className="ps5-body">
        <div>
          <div style={{marginBottom:16}}>
            <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:13,fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",color:"var(--text3)",marginBottom:12}}>Performance Comparison @ 1440p</div>
            {[
              {game:"Fortnite", pc: Math.round(140+budget/30), ps5:60},
              {game:"FC 26", pc: Math.round(120+budget/35), ps5:60},
              {game:"Valorant", pc: Math.round(200+budget/20), ps5:60},
            ].map(row => (
              <div key={row.game} style={{marginBottom:16}}>
                <div style={{display:"flex",justifyContent:"space-between",fontSize:12,color:"var(--text2)",marginBottom:6}}>
                  <span>{row.game}</span>
                  <span><b style={{color:"var(--accent)"}}>{row.pc} FPS</b> PC vs <b style={{color:"#5c8fe0"}}>{row.ps5} FPS</b> PS5</span>
                </div>
                <div className="vs-bar">
                  <div className="vs-bar-pc" style={{width:`${Math.min(75,row.pc/6)}%`}}>PC</div>
                  <div className="vs-bar-ps5" style={{width:`${100-Math.min(75,row.pc/6)}%`}}>PS5</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{background:"var(--bg2)",border:"1px solid var(--border2)",borderRadius:6,padding:16}}>
            <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:13,fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",color:"var(--text3)",marginBottom:10}}>Platform Advantages</div>
            {[
              {label:"Mod support", pc:true},
              {label:"Upgradeable hardware", pc:true},
              {label:"Backward compatibility", pc:true},
              {label:"Exclusive titles", pc:false},
              {label:"Plug & play", pc:false},
              {label:"4K 120fps standard", pc:budget>3500},
            ].map(row => (
              <div key={row.label} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:"1px solid rgba(30,45,64,0.5)",fontSize:13}}>
                <span style={{color:"var(--text2)"}}>{row.label}</span>
                <span>{row.pc ? "✅ PC" : "🎮 PS5"}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="ps5-result-card" style={{marginBottom:16}}>
            <div style={{fontFamily:"'Share Tech Mono',monospace",fontSize:11,color:"var(--text3)",letterSpacing:"0.15em",textTransform:"uppercase"}}>vs PS5 Standard</div>
            <div className={`ps5-verdict ${beatsPs5?"win":"lose"}`}>{beatsPs5 ? "✓ BEATS IT" : "✗ BELOW"}</div>
            <div className="ps5-margin" style={{color: beatsPs5?"var(--green)":"var(--accent2)"}}>
              {beatsPs5 ? `${Math.round((budget/ps5Price-1)*100)}% more performance per frame` : `AED ${ps5Price - budget} short of matching PS5`}
            </div>
          </div>

          <div className="ps5-result-card" style={{marginBottom:16}}>
            <div style={{fontFamily:"'Share Tech Mono',monospace",fontSize:11,color:"var(--text3)",letterSpacing:"0.15em",textTransform:"uppercase"}}>vs PS5 Pro</div>
            <div className={`ps5-verdict ${beatsPs5Pro?"win":"lose"}`}>{beatsPs5Pro ? "✓ BEATS IT" : "✗ BELOW"}</div>
            <div className="ps5-margin" style={{color: beatsPs5Pro?"var(--green)":"var(--accent2)"}}>
              {beatsPs5Pro ? `You're in PC Master Race territory` : `Need AED ${ps5ProPrice - budget} more to match PS5 Pro`}
            </div>
          </div>

          <div style={{background:"var(--bg2)",border:"1px solid var(--border2)",borderRadius:6,padding:16}}>
            <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:13,fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",color:"var(--text3)",marginBottom:8}}>AI Verdict</div>
            <div style={{fontSize:14,color:"var(--text)",lineHeight:1.6}}>
              {budget < 1500
                ? "⚠️ At this budget, a PS5 is the smarter choice. Wait 6 months and save more."
                : budget < 2500
                ? "⚡ Competitive with PS5 on FPS. PC wins on flexibility and future upgrades."
                : "🔥 PC absolutely dominates. Higher FPS, mods, upgradeable, better long-term value."}
            </div>
            <button className="btn-primary" style={{width:"100%",marginTop:16,padding:"10px"}}>Share This Result</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function BattleSection() {
  const battles = [
    { a:"RTX 5070", b:"RX 9070 XT", metrics:[
      {label:"Avg FPS (1440p)", aVal:83, bVal:80, aNum:"172", bNum:"166"},
      {label:"Rasterization", aVal:85, bVal:82, aNum:"A+", bNum:"A"},
      {label:"Ray Tracing", aVal:90, bVal:68, aNum:"94", bNum:"71"},
      {label:"VRAM", aVal:75, bVal:100, aNum:"12GB", bNum:"16GB"},
      {label:"Power Eff.", aVal:88, bVal:80, aNum:"2.4fps/W", bNum:"2.1fps/W"},
      {label:"Value Score", aVal:84, bVal:86, aNum:"84", bNum:"86"},
    ], winner:"RX 9070 XT", reason:"Better value + more VRAM. RTX 5070 wins in ray tracing." },
    { a:"Ryzen 7 9800X3D", b:"Core Ultra 9 285K", metrics:[
      {label:"Gaming Perf.", aVal:98, bVal:85, aNum:"S Tier", bNum:"A Tier"},
      {label:"Productivity", aVal:82, bVal:92, aNum:"82", bNum:"92"},
      {label:"Power Draw", aVal:88, bVal:72, aNum:"120W", bNum:"253W"},
      {label:"Price", aVal:80, bVal:70, aNum:"AED 1499", bNum:"AED 1799"},
      {label:"Platform", aVal:75, bVal:90, aNum:"AM5", bNum:"LGA1851"},
      {label:"Cache", aVal:100, bVal:72, aNum:"104MB", bNum:"36MB"},
    ], winner:"Ryzen 7 9800X3D", reason:"Best gaming CPU alive. Massive 3D V-Cache advantage." },
  ];
  const [tab, setTab] = useState(0);
  const b = battles[tab];

  return (
    <div className="battle-arena">
      <div className="battle-header">
        <div className="battle-competitor">
          <div className="battle-competitor-name" style={{color:"var(--accent)"}}>{b.a}</div>
          <div className="battle-competitor-sub">CHALLENGER</div>
        </div>
        <div className="battle-vs">VS</div>
        <div className="battle-competitor">
          <div className="battle-competitor-name" style={{color:"var(--accent2)"}}>{b.b}</div>
          <div className="battle-competitor-sub">DEFENDER</div>
        </div>
      </div>

      <div style={{padding:"16px 40px 0",background:"var(--surface)",borderBottom:"1px solid var(--border)"}}>
        <div style={{display:"flex",gap:16}}>
          {battles.map((bt,i) => (
            <button key={i} onClick={()=>setTab(i)}
              style={{background:"none",border:"none",cursor:"pointer",
                fontFamily:"'Barlow Condensed',sans-serif",fontSize:14,fontWeight:700,
                color: i===tab ? "var(--accent)" : "var(--text3)",
                borderBottom: i===tab ? "2px solid var(--accent)" : "2px solid transparent",
                paddingBottom:12,textTransform:"uppercase",letterSpacing:"0.08em"}}>
              {bt.a} vs {bt.b}
            </button>
          ))}
        </div>
      </div>

      <div className="battle-grid">
        <div className="battle-left">
          <div style={{fontFamily:"'Share Tech Mono',monospace",fontSize:11,color:"var(--text3)",letterSpacing:"0.15em",textTransform:"uppercase",marginBottom:20}}>Performance Metrics</div>
          {b.metrics.map(m => (
            <div className="battle-metric" key={m.label}>
              <div className="battle-metric-label">{m.label}</div>
              <div className="battle-bars">
                <div className="battle-bar battle-bar-1" style={{width:`${m.aVal}%`}} />
                <div className="battle-bar battle-bar-2" style={{width:`${m.bVal}%`}} />
              </div>
              <div style={{display:"flex",flexDirection:"column",gap:2,marginLeft:8}}>
                <div className="battle-bar-val" style={{color:"var(--accent)"}}>{m.aNum}</div>
                <div className="battle-bar-val" style={{color:"var(--accent2)"}}>{m.bNum}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="battle-right">
          <div style={{fontFamily:"'Share Tech Mono',monospace",fontSize:11,color:"var(--text3)",letterSpacing:"0.15em",textTransform:"uppercase",marginBottom:20}}>Analysis</div>
          <div style={{background:"var(--bg2)",border:"1px solid var(--border2)",borderRadius:6,padding:20,marginBottom:16}}>
            <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:14,fontWeight:700,color:"var(--text3)",textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:6}}>Upgrade Value</div>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:13,color:"var(--text2)"}}>
              <span>If upgrading from RX 6700 XT:</span>
              <span style={{color:"var(--green)",fontWeight:600}}>+38% FPS</span>
            </div>
          </div>

          <div style={{background:"var(--bg2)",border:"1px solid var(--border2)",borderRadius:6,padding:20,marginBottom:16}}>
            <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:14,fontWeight:700,color:"var(--text3)",textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:10}}>Use Case Wins</div>
            {[
              {label:"1440p Gaming", winner:b.a, color:"var(--accent)"},
              {label:"4K Gaming", winner:b.b, color:"var(--accent2)"},
              {label:"Ray Tracing", winner:b.a, color:"var(--accent)"},
              {label:"Value/AED", winner:b.b, color:"var(--accent2)"},
            ].map(row => (
              <div key={row.label} style={{display:"flex",justifyContent:"space-between",padding:"5px 0",borderBottom:"1px solid var(--border)",fontSize:12}}>
                <span style={{color:"var(--text2)"}}>{row.label}</span>
                <span style={{color:row.color,fontFamily:"'Barlow Condensed',sans-serif",fontWeight:700}}>{row.winner}</span>
              </div>
            ))}
          </div>

          <div style={{background:"rgba(0,255,136,0.05)",border:"1px solid rgba(0,255,136,0.2)",borderRadius:6,padding:20}}>
            <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:13,fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",color:"var(--green)",marginBottom:8}}>🏆 Winner: {b.winner}</div>
            <div style={{fontSize:13,color:"var(--text2)",lineHeight:1.6}}>{b.reason}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HardwareDB() {
  const [tab, setTab] = useState(0);
  const [sort, setSort] = useState("score");

  const sorted = [...GPU_DB].sort((a,b) => {
    if(sort==="price") return a.price-b.price;
    if(sort==="fps") return b.fps1440-a.fps1440;
    return b.score-a.score;
  });

  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
        <div className="tabs" style={{margin:0,flex:1,maxWidth:400}}>
          {["GPUs","CPUs","Builds"].map((t,i) => (
            <button key={t} className={`tab ${tab===i?"active":""}`} onClick={()=>setTab(i)}>{t}</button>
          ))}
        </div>
        <div style={{display:"flex",gap:8,marginLeft:16}}>
          {["score","fps","price"].map(s => (
            <button key={s} onClick={()=>setSort(s)}
              style={{
                background: sort===s ? "var(--accent)" : "var(--surface2)",
                color: sort===s ? "var(--bg)" : "var(--text3)",
                border: "1px solid var(--border2)", borderRadius:3, padding:"6px 12px",
                fontFamily:"'Barlow Condensed',sans-serif",fontSize:12,fontWeight:700,
                textTransform:"uppercase",letterSpacing:"0.08em",cursor:"pointer"
              }}>{s==="score"?"Value":s==="fps"?"FPS":"Price"}</button>
          ))}
        </div>
      </div>

      <div style={{background:"var(--surface)",border:"1px solid var(--border)",borderRadius:8,overflow:"hidden"}}>
        <table className="hw-table">
          <thead>
            <tr>
              <th>GPU</th><th>Tier</th>
              <th>1080p FPS</th><th>1440p FPS</th><th>4K FPS</th>
              <th>VRAM</th><th>TDP</th><th>Price</th><th>Score</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((g,i) => (
              <tr key={g.name}>
                <td><span className="gpu-name">{g.name}</span></td>
                <td><span className={`tier-badge tier-${g.tier}`}>{g.tier}</span></td>
                <td style={{color:"var(--text)"}}>{g.fps1080}</td>
                <td style={{color:"var(--text)",fontWeight:600}}>{g.fps1440}</td>
                <td style={{color:"var(--text2)"}}>{g.fps4k}</td>
                <td>
                  <div style={{display:"flex",alignItems:"center",gap:8}}>
                    <div className="vram-bar"><div className="vram-fill" style={{width:`${(g.vram/32)*100}%`}}/></div>
                    <span>{g.vram}GB</span>
                  </div>
                </td>
                <td>{g.tdp}W</td>
                <td style={{color:"var(--accent3)",fontFamily:"'Barlow Condensed',sans-serif",fontWeight:700}}>AED {g.price.toLocaleString()}</td>
                <td>
                  <div style={{display:"flex",alignItems:"center",gap:8}}>
                    <div style={{width:40,height:4,background:"var(--border)",borderRadius:2,overflow:"hidden"}}>
                      <div style={{width:`${g.score}%`,height:"100%",background:"var(--accent)",borderRadius:2}}/>
                    </div>
                    <span style={{color:"var(--accent)",fontFamily:"'Barlow Condensed',sans-serif",fontWeight:700,fontSize:14}}>{g.score}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function GameRigAI() {
  const [activeSection, setActiveSection] = useState("builder");

  const navItems = [
    {id:"builder",label:"Builder"},
    {id:"compare",label:"Build Battles"},
    {id:"database",label:"Hardware DB"},
    {id:"ps5",label:"PS5 Destroyer"},
    {id:"platform",label:"Platform"},
  ];

  const scroll = (id) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({behavior:"smooth", block:"start"});
  };

  const features = [
    { icon:"⚡", title:"Game-First Builder", desc:"Select your games and budget. AI handles every compatibility decision, bottleneck, and value optimization.", tag:"CORE FEATURE" },
    { icon:"🆚", title:"Build Battles", desc:"Head-to-head comparisons of any GPU, CPU, or full build with real FPS data and AI analysis.", tag:"INTERACTIVE" },
    { icon:"🎮", title:"PS5 Destroyer", desc:"Instant verdict: does your budget beat a PS5? Compare FPS, value, exclusives, and long-term cost.", tag:"VIRAL TOOL" },
    { icon:"📈", title:"Upgrade Simulator", desc:"Enter your current PC. Get the cheapest, smartest, and highest-impact upgrade paths instantly.", tag:"SMART AI" },
    { icon:"🌍", title:"Global Hardware DB", desc:"Every GPU and CPU ever made, with real benchmarks, value scores, historical prices, and FPS data.", tag:"DATABASE" },
    { icon:"🔮", title:"Future-Proof Engine", desc:"Scores any build 0-100 on upgrade difficulty, platform age, game readiness, and lifespan projection.", tag:"UNIQUE" },
    { icon:"💰", title:"Price Tracker", desc:"Live prices across Amazon, Microless, Noon with alerts and historical charts.", tag:"LIVE DATA" },
    { icon:"🏆", title:"Build Share Network", desc:"Save, rate, and share builds. Follow creators. Browse top community builds by game and budget.", tag:"SOCIAL" },
    { icon:"🤖", title:"AI Hardware Coach", desc:"Ask anything: bottleneck check, scam detection, upgrade timing, buying advice. Always-on expert.", tag:"AI CORE" },
    { icon:"📚", title:"Learning Center", desc:"Every component explained simply. No jargon. Built for first-time PC builders.", tag:"EDUCATION" },
    { icon:"📊", title:"Benchmark Center", desc:"Search any GPU × CPU × Game × Resolution combination for real FPS estimates.", tag:"DATA" },
    { icon:"🔒", title:"Verified Marketplace", desc:"Buy, sell, and trade used hardware with seller ratings and fraud protection.", tag:"MARKETPLACE" },
  ];

  const roadmapPhases = [
    { num:"PHASE 01", title:"Foundation", time:"Months 1–4",
      items:["Game-First Builder with AI engine","Hardware Database (500+ GPUs/CPUs)","PS5 Destroyer tool","Build comparison","SEO foundation (5,000 pages)","UAE/Saudi launch"] },
    { num:"PHASE 02", title:"Growth", time:"Months 5–10",
      items:["Price Tracker (live APIs)","Build Share Network","Upgrade Simulator","AI Hardware Coach","Learning Center","Regional expansion (EU, US)","Affiliate monetization live"] },
    { num:"PHASE 03", title:"Ecosystem", time:"Months 11–24",
      items:["Verified Marketplace","Mobile companion app","Gamification system","Premium accounts","Content Engine (auto SEO)","Build Battles (community)","Series A fundraise"] },
  ];

  const techArch = [
    { title:"Frontend", items:["Next.js 15 App Router","TypeScript","Tailwind CSS","Framer Motion","React Query","Zustand","Vercel Edge"] },
    { title:"Backend", items:["Supabase (Postgres)","Redis cache","Clerk Auth","tRPC","Node.js workers","Cron price jobs","Rate limiting"] },
    { title:"AI Layer", items:["Claude API (Anthropic)","Custom benchmark model","Bottleneck scorer","FPS estimator","Semantic search","Embeddings DB","Rec engine"] },
    { title:"Data & SEO", items:["1M+ benchmark rows","Hardware specs DB","Game perf matrix","Next.js SSG/ISR","Sitemap generator","Structured data","Price history API"] },
  ];

  const mono = [
    { icon:"🔗", title:"Affiliate Links", desc:"Amazon, Microless, Noon. Every component click is tracked. Est. 3-8% commission per purchase.", est:"Est: $40K–120K/mo at scale" },
    { icon:"⭐", title:"Premium Accounts", desc:"Unlimited builds, price alerts, AI coach priority, exclusive benchmarks. AED 29/mo.", est:"Est: $15K–50K/mo at 1K users" },
    { icon:"🏪", title:"Marketplace Fees", desc:"5% transaction fee on used hardware sales. Trust badges for power sellers.", est:"Est: $10K–40K/mo at scale" },
    { icon:"📣", title:"Sponsored Placements", desc:"Featured builds, sponsored GPU comparisons, brand kit integrations. CPC/CPM model.", est:"Est: $20K–80K/mo" },
    { icon:"🤝", title:"Build Consultations", desc:"1-on-1 AI-powered or human expert build consultation. AED 49 flat fee.", est:"Est: $5K–25K/mo" },
    { icon:"💼", title:"B2B API Access", desc:"Hardware data, benchmark API, FPS estimator for retailers and reviewers.", est:"Est: $10K–30K/mo" },
  ];

  const seoPages = [
    "Best PC for Fortnite 2025","Best Gaming PC under AED 3000","RTX 5070 vs RX 9070 XT","Best PC for FC 26","RTX 5080 Review","Best CPU for gaming 2025",
    "How to build a gaming PC","Best PC for Valorant","Gaming PC vs PS5 Pro","Ryzen 9800X3D benchmark","Best 1440p GPU 2025","Cheapest PC that runs GTA VI",
    "Best gaming PC UAE","RTX 5070 Ti FPS test","Best budget gaming PC AED 2000","Gaming PC buying guide","Best white gaming PC build","PC upgrade guide 2025",
  ];

  return (
    <>
      <style>{STYLE}</style>
      <div className="scanline" />
      <div className="noise" />

      {/* NAV */}
      <nav className="nav">
        <div className="nav-logo">
          GAME<span>RIG</span> <div className="ai-badge">AI</div>
        </div>
        <div className="nav-links">
          {navItems.map(n => (
            <button key={n.id} className={`nav-link ${activeSection===n.id?"active":""}`} onClick={()=>scroll(n.id)}>{n.label}</button>
          ))}
        </div>
        <button className="nav-cta">Get Started Free</button>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-grid" />
        <div className="hero-glow" />
        <div className="hero-glow2" />
        <div className="hero-tag">// AI-POWERED GAMING PC PLATFORM</div>
        <h1 className="hero-title">
          <div>The Future of</div>
          <div className="line2">PC Gaming</div>
          <div className="line3">Starts Here</div>
        </h1>
        <p className="hero-sub">
          Never think about CPUs, GPUs, or compatibility again. Tell us your games and budget. GameRig AI handles everything else.
        </p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={()=>scroll("builder")}>⚡ Build My PC — Free</button>
          <button className="btn-secondary" onClick={()=>scroll("ps5")}>Can I Beat a PS5?</button>
        </div>
        <div className="hero-stats">
          {[
            {num:"847+", label:"Components Analyzed"},
            {num:"12M+", label:"FPS Data Points"},
            {num:"50K+", label:"Builds Generated"},
            {num:"4.9★", label:"User Rating"},
          ].map(s => (
            <div className="hero-stat" key={s.label}>
              <div className="hero-stat-num">{s.num}</div>
              <div className="hero-stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="section-divider" />

      {/* BUILDER */}
      <section id="builder" className="section">
        <div className="section-label">// FEATURE 01</div>
        <div className="section-title">Game-First <em>Builder</em></div>
        <BuilderSection />
      </section>

      <div className="section-divider" />

      {/* PS5 */}
      <section id="ps5" className="section">
        <div className="section-label">// FEATURE 03</div>
        <div className="section-title">PS5 <em>Destroyer</em></div>
        <PS5Section />
      </section>

      <div className="section-divider" />

      {/* BUILD BATTLES */}
      <section id="compare" className="section">
        <div className="section-label">// FEATURE 04</div>
        <div className="section-title">Build <em>Battles</em></div>
        <BattleSection />
      </section>

      <div className="section-divider" />

      {/* HARDWARE DB */}
      <section id="database" className="section">
        <div className="section-label">// FEATURE 02</div>
        <div className="section-title">Hardware <em>Database</em></div>
        <HardwareDB />
      </section>

      <div className="section-divider" />

      {/* PLATFORM */}
      <section id="platform" className="section">
        <div className="section-label">// THE ECOSYSTEM</div>
        <div className="section-title">Full Platform <em>Features</em></div>
        <div className="features-grid">
          {features.map(f => (
            <div className="feature-card" key={f.title}>
              <div className="feature-icon">{f.icon}</div>
              <div className="feature-title">{f.title}</div>
              <div className="feature-desc">{f.desc}</div>
              <div className="feature-tag">{f.tag}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="section-divider" />

      {/* ROADMAP */}
      <section className="section">
        <div className="section-label">// EXECUTION</div>
        <div className="section-title">Launch <em>Roadmap</em></div>
        <div className="roadmap">
          {roadmapPhases.map((p,i) => (
            <div className="roadmap-phase" key={p.num} style={i===0?{borderLeft:`3px solid var(--accent)`}:{}}>
              <div className="phase-num">{p.num}</div>
              <div className="phase-title">{p.title}</div>
              <div className="phase-timeline">{p.time}</div>
              {p.items.map(item => (
                <div className="phase-item" key={item}>
                  <div className="phase-bullet" />
                  <div className="phase-item-text">{item}</div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <div className="section-divider" />

      {/* TECH ARCH */}
      <section className="section">
        <div className="section-label">// TECHNICAL</div>
        <div className="section-title">Tech <em>Architecture</em></div>
        <div className="arch-grid">
          {techArch.map(col => (
            <div className="arch-col" key={col.title}>
              <div className="arch-col-title">{col.title}</div>
              {col.items.map(item => (
                <div className="arch-item" key={item}>{item}</div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <div className="section-divider" />

      {/* MONETIZATION */}
      <section className="section">
        <div className="section-label">// REVENUE</div>
        <div className="section-title">Monetization <em>Strategy</em></div>
        <div className="mono-grid">
          {mono.map(m => (
            <div className="mono-card" key={m.title}>
              <div className="mono-icon">{m.icon}</div>
              <div className="mono-title">{m.title}</div>
              <div className="mono-desc">{m.desc}</div>
              <div className="mono-est">{m.est}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="section-divider" />

      {/* SEO */}
      <section className="section">
        <div className="section-label">// GROWTH ENGINE</div>
        <div className="section-title">SEO <em>Domination</em></div>
        <div style={{marginBottom:24,background:"var(--surface)",border:"1px solid var(--border)",borderRadius:8,padding:28,display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:20}}>
          {[
            {label:"Target Pages at Launch",val:"5,000+",color:"var(--accent)"},
            {label:"Target Pages at 12 Months",val:"50,000+",color:"var(--accent3)"},
            {label:"Est. Monthly Organic Traffic",val:"2M+",color:"var(--green)"},
          ].map(s => (
            <div key={s.label} style={{textAlign:"center"}}>
              <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:40,fontWeight:900,color:s.color,lineHeight:1}}>{s.val}</div>
              <div style={{fontSize:12,color:"var(--text3)",marginTop:4,letterSpacing:"0.08em",textTransform:"uppercase"}}>{s.label}</div>
            </div>
          ))}
        </div>
        <div style={{marginBottom:16,fontFamily:"'Share Tech Mono',monospace",fontSize:11,color:"var(--text3)",letterSpacing:"0.15em",textTransform:"uppercase"}}>
          Sample Target Pages (auto-generated at scale)
        </div>
        <div className="seo-grid">
          {seoPages.map(p => (
            <div className="seo-page" key={p}>
              {p}
              <div className="seo-vol">vol: {Math.round(1000+Math.random()*49000).toLocaleString()}/mo</div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div>
          <div className="footer-logo">GAME<span>RIG</span> AI</div>
          <div style={{fontSize:12,color:"var(--text3)",marginTop:4}}>The last PC website you'll ever need.</div>
        </div>
        <div className="footer-links">
          {["Builder","Hardware DB","Build Battles","PS5 Destroyer","Blog","API","About"].map(l => (
            <div className="footer-link" key={l}>{l}</div>
          ))}
        </div>
        <div className="footer-copy">© 2025 GameRig AI · Built for gamers, by AI</div>
      </footer>
    </>
  );
}
