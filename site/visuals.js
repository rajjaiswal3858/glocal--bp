// Icons and the HTML/SVG product illustrations. All drawn for this site; the
// data inside them is sample data, so every visual is hidden from assistive tech
// and captioned as illustrative where it stands alone.

const PATHS = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  play: '<path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/>',
  code: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4.5l-3 15"/>',
  agent: '<rect x="4" y="8" width="16" height="11" rx="3.5"/><path d="M12 8V4M9 13v1.5M15 13v1.5M1.8 12.5v3M22.2 12.5v3"/><circle cx="12" cy="3.5" r=".8"/>',
  spark: '<path d="M11 3.5c.7 4.6 2.4 6.3 7 7-4.6.7-6.3 2.4-7 7-.7-4.6-2.4-6.3-7-7 4.600-.7 6.300-2.400 7-7zM18.500 15.500c.3 1.900 1 2.600 2.900 2.900-1.900.3-2.600 1-2.900 2.900-.3-1.900-1-2.600-2.900-2.900 1.900-.3 2.600-1 2.900-2.900z"/>',
  flow: '<rect x="3" y="3.500" width="7" height="6" rx="1.800"/><rect x="14" y="14.500" width="7" height="6" rx="1.800"/><path d="M10 6.500h4.500a3 3 0 0 1 3 3v5M6.500 9.500v5a3 3 0 0 0 3 3H14"/>',
  chart: '<path d="M4 4v13a3 3 0 0 0 3 3h13M8 14l3.500-4 3 2.500L20 6"/>',
  data: '<ellipse cx="12" cy="5.500" rx="7.500" ry="2.800"/><path d="M4.500 5.500v13c0 1.500 3.400 2.800 7.500 2.800s7.500-1.300 7.500-2.800v-13M4.500 12c0 1.500 3.400 2.800 7.500 2.800s7.500-1.300 7.500-2.800"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.500 8.500-2 5-5 2 2-5z"/>',
  heart: '<path d="M12 20S3.500 15 3.500 9A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8.500 2c0 6-8.500 11-8.500 11zM7 11.500h2.500l1.500-2.500 2 5 1.500-2.500H17"/>',
  bank: '<path d="M3.500 9.500 12 4l8.500 5.500zM5.500 10v7M10 10v7M14 10v7M18.500 10v7M3.500 20h17"/>',
  bag: '<path d="M5.500 8h13l1 12h-15zM8.500 10.500V7a3.500 3.500 0 0 1 7 0v3.500"/>',
  building: '<path d="M5 21V5l8-2v18M13 9l6 1.500V21M3 21h18M8 8.500h2M8 12.500h2M8 16.500h2M16 14.500h.1M16 17.500h.1"/>',
  cap: '<path d="m2.500 9.500 9.500-5 9.500 5-9.500 5zM6.500 12v4.500c2.500 2.500 8.500 2.500 11 0V12M21.500 9.500v6"/>',
  chip: '<rect x="6" y="6" width="12" height="12" rx="2.500"/><path d="M10 10h4v4h-4zM9 2.500V6M15 2.500V6M9 18v3.500M15 18v3.500M2.500 9H6M2.500 15H6M18 9h3.500M18 15h3.500"/>',
  search: '<circle cx="11" cy="11" r="6.500"/><path d="m16 16 4.500 4.500"/>',
  doc: '<path d="M6 3h8l4.500 4.500V21H6zM14 3v5h4.500M9 12.500h6M9 16.500h4"/>',
  chat: '<path d="M4 5h16v11H11l-4.500 4v-4H4zM8.500 9.500h7M8.500 12.500h4"/>',
  rocket: '<path d="M12 15.500 8.500 12c1-4.500 4.500-8.500 11-8.500 0 6.500-4 10-7.500 12zM8.500 12H4.500L7 8h3M12 15.500v4L16 17v-3M6.500 15.500c-1.500.5-2.500 2-2.500 4.500 2.500 0 4-1 4.500-2.500"/>',
  loop: '<path d="M19.500 11A7.500 7.500 0 0 0 6 7L3.500 9.500M4.500 13A7.500 7.500 0 0 0 18 17l2.500-2.500M3.500 4.500v5h5M20.500 19.500v-5h-5"/>',
  target: '<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="4.500"/><circle cx="12" cy="12" r=".8"/>',
  layers: '<path d="m12 3 9 4.500-9 4.500-9-4.500zM3 12l9 4.500 9-4.500M3 16.500 12 21l9-4.500"/>',
  team: '<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c0-4 3-6.500 6.500-6.500s6.500 2.500 6.500 6.500M15.500 4.800a3.500 3.500 0 0 1 0 6.400M18 14c2.200.9 3.500 3 3.500 6"/>',
  shield: '<path d="M12 3 4.500 6v5.500c0 4.500 3 8 7.500 9.500 4.500-1.500 7.500-5 7.500-9.500V6zM8.500 12l2.500 2.500 4.500-5"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7.500 8 6 8-6"/>',
  phone: '<path d="M5 3.500h4l1.500 5-2.500 1.500c1 2.500 3 4.500 5.500 5.500l1.500-2.500 5 1.500v4c0 1-1 2-2 2C10 20 4 14 3 5.500c0-1 1-2 2-2z"/>',
  pin: '<path d="M12 21s7-6 7-11.500a7 7 0 0 0-14 0C5 15 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>',
  eye: '<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>',
};
const icon = (n, cls = '') => `<svg class="i ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PATHS[n] || PATHS.spark}</svg>`;

// The "G / AI" loop from the Glocal favicon, as a plain mark.
const mark = (cls = '') => `<svg class="mark ${cls}" viewBox="12 7 40 50" fill="none" stroke-width="9" stroke-linejoin="round" aria-hidden="true"><path d="M20 25V40Q20 49 29 49H35Q44 49 44 40V25" stroke="#ff4fa8"/><path d="M20 39V24Q20 15 29 15H35Q44 15 44 24V39" stroke="#f5f3ff"/><path d="M44 25V40" stroke="#ff4fa8"/></svg>`;

const head = (title, chip, tone = '') => `<div class="ui-h"><b>${title}</b><span class="tag ${tone}">${chip}</span></div>`;
const row = (ic, a, b, state, tone = '') => `<div class="ui-r"><span class="tile">${icon(ic)}</span><span class="ui-t"><b>${a}</b><small>${b}</small></span><span class="tag ${tone}">${state}</span></div>`;

const V = {
  agent: () => `<div class="ui">${head('Returns agent', 'Running', 'live')}
    ${row('chat', 'Read the request', 'Customer wants to return an item', 'Done', 'ok')}
    ${row('search', 'Look up the order', 'Order system · 1 match', 'Done', 'ok')}
    ${row('shield', 'Check return policy', 'Within the return window', 'Done', 'ok')}
    ${row('bank', 'Prepare refund', 'Waiting for a person', 'Review', 'warn')}
    <div class="ui-a"><span class="btn-s">Edit</span><span class="btn-s p">Approve refund</span></div></div>
    <div class="ui float f2"><span class="tile">${icon('eye')}</span><span><b>Every step logged</b><small>4 actions recorded</small></span></div>`,

  knowledge: () => `<div class="ui">${head('Ask your documents', '3 sources')}
    <p class="bub me">Can the tenant end the lease early?</p>
    <p class="bub"><span>Yes. The tenant may end it at month 36 with six months’ written notice.</span> <mark>1</mark> <mark>2</mark></p>
    <div class="src"><span class="tile">${icon('doc')}</span><span class="ui-t"><b>Lease agreement.pdf</b><small>Clause 14.2 · Break option</small></span></div>
    <div class="src"><span class="tile">${icon('doc')}</span><span class="ui-t"><b>Amendment 1.pdf</b><small>Section 3 · Notice period</small></span></div></div>
    <div class="ui float f1"><span class="tile">${icon('shield')}</span><span><b>Permission checked</b><small>Sources you can open</small></span></div>`,

  docs: () => `<div class="ui duo"><div class="paper"><b>INVOICE</b><i></i><i class="s"></i><i class="hl a"></i><i></i><i class="s"></i><i class="hl b"></i><i></i><i class="hl c"></i><span class="scan"></span></div>
    <div>${head('Extracted', 'Checked', 'ok')}
    <dl><dt>Supplier</dt><dd>Sample Supplies</dd><dt>Invoice no.</dt><dd>INV-0042</dd><dt>Order match</dt><dd class="ok">Matched</dd><dt>Tax code</dt><dd class="warn">Needs review</dd></dl></div></div>
    <div class="ui float f2"><span class="tile">${icon('team')}</span><span><b>1 field to review</b><small>Sent to the finance queue</small></span></div>`,

  forecast: () => `<div class="ui">${head('Weekly demand', 'Sample data')}
    <svg class="plot" viewBox="0 0 320 150" aria-hidden="true"><g stroke="currentColor" opacity=".1"><path d="M0 30h320M0 70h320M0 110h320"/></g>
    <path d="M190 74C215 60 235 52 255 44S300 26 320 14V66C300 72 275 80 255 84S215 84 190 74z" fill="#6d28d9" opacity=".13"/>
    <path class="draw" pathLength="1" d="M0 112C20 104 30 118 48 100S80 92 96 98 126 62 146 76 172 82 190 74" fill="none" stroke="#6d28d9" stroke-width="3" stroke-linecap="round"/>
    <path d="M190 74C215 66 235 66 255 62S300 50 320 38" fill="none" stroke="#d61f7f" stroke-width="3" stroke-dasharray="6 6" stroke-linecap="round"/>
    <circle cx="190" cy="74" r="5.500" fill="#fff" stroke="#6d28d9" stroke-width="3"/></svg>
    <div class="legend"><span><i style="background:#6d28d9"></i>Actual</span><span><i style="background:#d61f7f"></i>Forecast</span><span><i style="background:#ddd0f7"></i>Likely range</span></div>
    <div class="bars"><span>Season</span><i style="--w:82%"></i><span>Promotion</span><i style="--w:56%"></i><span>Weather</span><i style="--w:28%"></i></div></div>`,

  pipeline: () => `<div class="ui pipe"><div class="col"><span class="node">${icon('team')}CRM</span><span class="node">${icon('bank')}ERP</span><span class="node">${icon('doc')}Files</span><span class="node">${icon('chat')}Tickets</span></div>
    <svg viewBox="0 0 60 200" preserveAspectRatio="none" aria-hidden="true"><path d="M0 25C40 25 20 100 60 100M0 75C35 75 25 100 60 100M0 125C35 125 25 100 60 100M0 175C40 175 20 100 60 100"/></svg>
    <div class="hub">${icon('data')}<b>Governed data</b><small>Checked and documented</small></div>
    <svg viewBox="0 0 60 200" preserveAspectRatio="none" aria-hidden="true"><path d="M0 100C40 100 20 42 60 42M0 100H60M0 100C40 100 20 158 60 158"/></svg>
    <div class="col"><span class="node">${icon('chart')}Reports</span><span class="node">${icon('spark')}Models</span><span class="node">${icon('agent')}Agents</span></div></div>`,

  roadmap: () => `<div class="ui">${head('Opportunity map', 'Sample data')}
    <div class="matrix"><span class="ax y">Value</span><span class="ax x">Effort</span><em>Start here</em>
    <i class="d hot" style="left:22%;top:24%"><b>1</b></i><i class="d hot" style="left:38%;top:36%"><b>2</b></i><i class="d" style="left:68%;top:22%"><b>3</b></i><i class="d" style="left:58%;top:62%"><b>4</b></i><i class="d" style="left:26%;top:72%"><b>5</b></i><i class="d" style="left:84%;top:76%"><b>6</b></i></div>
    <div class="keyed"><span><b>1</b>Invoice intake</span><span><b>2</b>Policy search</span><span><b>3</b>Demand forecast</span></div></div>`,

  custom: () => `<div class="ui codeui"><div class="dots"><i></i><i></i><i></i><span>review_assistant</span></div>
    <pre><span class="k">def</span> <span class="f">review</span>(case):
  facts  = gather(case.sources)
  draft  = model.answer(case, facts)
  checks = rules.verify(draft)

  <span class="k">if</span> checks.passed:
    <span class="k">return</span> draft
  <span class="k">return</span> <span class="f">ask_a_person</span>(draft, checks)</pre></div>
    <div class="ui float f1"><span class="tile">${icon('check')}</span><span><b>Tests passed</b><small>Ready for release</small></span></div>`,

  guard: () => `<div class="ui">${head('Release controls', 'Live to pilot group', 'live')}
    ${[['Approve before sending', 1], ['Pause on low confidence', 1], ['Alert on unusual cost', 1], ['Full autonomy', 0]].map(([t, on]) => `<div class="ui-r"><span class="ui-t"><b>${t}</b></span><span class="sw ${on ? 'on' : ''}"></span></div>`).join('')}
    <div class="ramp"><small>Rollout</small><span><i class="on"></i><i class="on"></i><i></i><i></i></span></div></div>`,

  evals: () => `<div class="ui">${head('Quality checks', 'Sample run')}
    ${[['Answers match the source', 'Pass', 'ok'], ['Declines unknown questions', 'Pass', 'ok'], ['Follows tone guidelines', 'Pass', 'ok'], ['Handles scanned files', 'Improve', 'warn']].map(([a, s, t]) => `<div class="ui-r"><span class="ui-t"><b>${a}</b></span><span class="tag ${t}">${s}</span></div>`).join('')}
    <div class="spark">${[38, 46, 44, 58, 55, 66, 72, 70, 82, 88].map(h => `<i style="height:${h}%"></i>`).join('')}</div></div>`,
};
// Smaller versions for the project deck on the home page.
const line = (a, state, tone = '') => `<div class="ui-r"><span class="ui-t"><b>${a}</b></span><span class="tag ${tone}">${state}</span></div>`;
const MINI = {
  docs: () => head('INV-0042', 'Checked', 'ok') + '<p class="bub">Supplier: <b>Sample Supplies</b><br>Order match: <b>Matched</b></p>' + line('Tax code', 'Needs review', 'warn'),
  agent: () => head('Returns agent', 'Running', 'live') + '<p class="bub">1. Read request: <b>Done</b><br>2. Check policy: <b>Done</b></p>' + line('Prepare refund', 'Review', 'warn'),
  knowledge: () => head('Ask your documents', '3 sources') + '<p class="bub me">Can the tenant end the lease early?</p><p class="bub">Yes. The tenant may end it at month 36 with six months’ written notice.</p>' + line('Lease agreement.pdf', 'Verified', 'ok'),
  forecast: () => head('Weekly demand', 'Sample data') + '<svg class="plot" viewBox="0 0 200 72"><path d="M5 58C35 54 50 36 75 44S115 28 135 34" fill="none" stroke="#6d28d9" stroke-width="2.5" stroke-linecap="round"/><path d="M135 34C155 30 175 20 195 12" fill="none" stroke="#d61f7f" stroke-width="2.5" stroke-dasharray="4 4" stroke-linecap="round"/><circle cx="135" cy="34" r="4" fill="#fff" stroke="#6d28d9" stroke-width="2"/></svg>' + line('Likely range', 'Updated', 'ok'),
};
const mini = n => `<div class="ui">${MINI[n]()}</div>`;
const visual = n => `<div class="vis vis-${n}" aria-hidden="true">${V[n]()}</div>`;

// Large framed scene used under the intro and in the final call to action:
// same composition as the BetterPitch product frame, with a Glocal workflow.
const workbench = () => `<div class="frame" aria-hidden="true"><div class="bench">
  <div class="bench-top"><span class="crumb">${mark()}<b>Workspace</b><span>/ Order support</span></span><span class="tabs"><i class="on">Workflow</i><i>Tests</i><i>Activity</i></span><span class="btn-s p">Publish</span></div>
  <div class="bench-body"><div class="rail">${['flow', 'agent', 'data', 'shield', 'chart'].map((x, i) => `<span class="${i ? '' : 'on'}">${icon(x)}</span>`).join('')}</div>
  <div class="canvas"><svg viewBox="0 0 1000 440" preserveAspectRatio="none"><path d="M170 90C330 90 340 220 500 220M170 220H500M170 350C330 350 340 220 500 220M500 220C660 220 670 90 830 90M500 220H830M500 220C660 220 670 350 830 350"/></svg>
  ${[['l', 1, 'chat', 'New request', 'Email, chat or voice'], ['l', 2, 'data', 'Order history', 'From your systems'], ['l', 3, 'doc', 'Policies', 'From your documents'], ['r', 1, 'spark', 'Draft reply', 'With sources'], ['r', 2, 'bank', 'Prepare refund', 'Within set limits'], ['r', 3, 'team', 'Hand to a person', 'With full context']].map(([s, n, ic, a, b]) => `<div class="ui step ${s}${n}"><span class="tile">${icon(ic)}</span><span><b>${a}</b><small>${b}</small></span></div>`).join('')}
  <div class="core"><span></span><span></span>${mark()}</div>
  <div class="who w1">${icon('agent')}<span><b>Support agent</b><small>Checking the order</small></span></div>
  <div class="who w2">${icon('team')}<span><b>Team lead</b><small>Approves refunds</small></span></div>
  <div class="who w3">${icon('shield')}<span><b>Guardrails</b><small>Policy applied</small></span></div>
  </div></div></div></div>`;

// Home page intro: the same workflow on a tilted 3D panel. site.js plays it one
// step at a time; without JavaScript it is a complete still picture.
const LANES = ['M170 90C330 90 340 220 500 220', 'M170 220H500', 'M170 350C330 350 340 220 500 220', 'M500 220C660 220 670 90 830 90', 'M500 220H830', 'M500 220C660 220 670 350 830 350'];
const stage = () => `<div class="stage" data-stage><div class="scene" aria-hidden="true"><div class="plane">
  <div class="bench-top"><span class="crumb">${mark()}<b>Workspace</b><span>/ Order support example</span></span><span class="tabs"><i class="on">Workflow</i><i>Tests</i><i>Activity</i></span><span class="btn-s p">Publish</span></div>
  <div class="bench-body"><div class="rail">${['flow', 'agent', 'data', 'shield', 'chart'].map((x, i) => `<span class="${i ? '' : 'on'}">${icon(x)}</span>`).join('')}</div>
  <div class="canvas"><svg viewBox="0 0 1000 440" preserveAspectRatio="none"><defs><linearGradient id="st-in" gradientUnits="userSpaceOnUse" x1="170" y1="0" x2="500" y2="0"><stop stop-color="#22d3ee"/><stop offset="1" stop-color="#6d28d9"/></linearGradient><linearGradient id="st-out" gradientUnits="userSpaceOnUse" x1="500" y1="0" x2="830" y2="0"><stop stop-color="#6d28d9"/><stop offset="1" stop-color="#ff4fa8"/></linearGradient></defs>
  ${LANES.map((d, i) => `<path class="lane" d="${d}" stroke="url(#st-${i < 3 ? 'in' : 'out'})"/><path class="comet" pathLength="1" d="${d}" stroke="url(#st-${i < 3 ? 'in' : 'out'})"/>`).join('')}</svg>
  ${[['l1', 'chat', 'New request', 'Email, chat or voice'], ['l2', 'data', 'Order history', 'From your systems'], ['l3', 'doc', 'Policies', 'From your documents'], ['r1', 'spark', 'Draft reply', 'With sources'], ['r2', 'bank', 'Prepare refund', 'Within set limits'], ['r3', 'team', 'Hand to a person', 'With full context']].map(([c, ic, a, b], i) => `<div class="ui step ${c}"><span class="tile t${i % 3}">${icon(ic)}</span><span><b>${a}</b><small>${b}</small></span><i class="ck">${icon('check')}</i></div>`).join('')}
  <div class="core"><span></span><span></span><div class="orb3">${mark()}</div></div>
  <div class="who w1">${icon('agent')}<span><b>Support agent</b><small>Checking the order</small></span></div>
  <div class="who w2">${icon('team')}<span><b>Team lead</b><small>Approves refunds</small></span></div>
  <div class="who w3">${icon('shield')}<span><b>Guardrails</b><small>Policy applied</small></span></div>
  </div></div>
  <span class="note3 n1">Starts by itself</span><span class="note3 n2">Follows your policy</span><span class="note3 n3">A person signs off</span>
  </div></div>
  <div class="stage-bar"><button type="button" class="flow-btn"><span class="ic-pause"><i></i><i></i></span>${icon('play')}<b>Play</b></button><span class="dots6" aria-hidden="true">${'<i></i>'.repeat(7)}</span><span class="now">Illustrative workflow with sample data</span></div></div>`;

// The logo as separate letters, so each can be animated (footer).
const wordmark = () => `<svg viewBox="-1 -9 353 50" fill="none" stroke-width="8" stroke-linejoin="round"><defs><linearGradient id="wm-ai" x1="288" y1="38" x2="351" y2="4" gradientUnits="userSpaceOnUse"><stop stop-color="#ff4fa8"/><stop offset="1" stop-color="#22d3ee"/></linearGradient></defs>${[
  '<path d="M40 8H11Q4 8 4 15V27Q4 34 11 34H29Q36 34 36 27V21H21" stroke="#ff4fa8"/>',
  '<path d="M51 4V34H79" stroke="#ff4fa8"/>',
  '<path d="M90 15V27Q90 34 97 34H115Q122 34 122 27V15" stroke="#ff4fa8"/><path d="M90 27V15Q90 8 97 8H115Q122 8 122 15V27" stroke="#c4b5fd"/><path d="M122 15V28" stroke="#ff4fa8"/>',
  '<path d="M171 8H144Q137 8 137 15V27Q137 34 144 34H171" stroke="#f5f3ff"/>',
  '<path d="M182 38V15Q182 8 189 8H207Q214 8 214 15V38M182 22H214" stroke="#f5f3ff"/>',
  '<path d="M229 4V34H257" stroke="#f5f3ff"/>',
  '<path d="M272 6V36" stroke="#f5f3ff" stroke-opacity=".38" stroke-width="2.5"/>',
  '<path d="M292 38V15Q292 8 299 8H317Q324 8 324 15V38M292 22H324" stroke="url(#wm-ai)"/>',
  '<path d="M343 4V38" stroke="url(#wm-ai)"/>'].map(p => `<g class="lt">${p}</g>`).join('')}</svg>`;

module.exports = { mini, stage, wordmark, icon, mark, visual, workbench };
