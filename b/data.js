/* Epsilon prototype — shared catalogue data, fitting drawings, search parser, quote store.
   Category / spigot-family counts and Elbow 90° sizes come from the live Epsilon catalogue (Dec 2026).
   Other family splits and dimensions are sample values for the prototype. */
window.EP = (() => {
  const DN = [20,25,32,40,50,63,75,90,110,125,140,160,180,200,225,250,280,315,355,400,450,500,560,630,710,800,900,1000,1200];
  const SDR = { '7.4': { pn: 25, l: 'H' }, '9': { pn: 20, l: 'G' }, '11': { pn: 16, l: 'C' }, '17': { pn: 10, l: 'B' }, '26': { pn: 6, l: 'A' } };
  const PNL = { 6: 'A', 10: 'B', 16: 'C', 20: 'G', 25: 'H' };

  const CATS = [
    { id: 'pipes', name: 'Pipes', count: 281, shape: 'pipe', desc: 'PE100 and uPVC pipe in 6 m lengths for water, gas and industrial mains. PN 3.2 to PN 20, OD 20 to 800 mm.' },
    { id: 'fittings', name: 'Fittings', count: 1666, shape: 'elbow90', desc: 'Spigot, electrofusion, transition, saddle and fabricated PE fittings for every joint type.' },
    { id: 'flanges', name: 'Flanges', count: 150, shape: 'flange', desc: 'Backing-ring flanges in zinc-coated steel, PP-coated steel or ductile iron. PN 6 / 10 / 16 / 25.' },
    { id: 'gaskets', name: 'Gaskets', count: 70, shape: 'gasket', desc: 'EPDM sealing gaskets sized to PE pipe SDR 7.4 / 11 / 17 for bolted flanged joints.' }
  ];
  const SUBS = [
    { id: 'spigot', cat: 'fittings', name: 'Spigot fittings', count: 958, shape: 'elbow90', desc: 'Butt-fusion fittings with long or short spigots for re-fusion and trimming.' },
    { id: 'electrofusion', cat: 'fittings', name: 'Electrofusion', count: 304, shape: 'coupler', desc: 'Embedded heating coils for fast, repeatable joints.' },
    { id: 'transition', cat: 'fittings', name: 'Transition', count: 119, shape: 'transition', desc: 'PE to brass or steel, threaded, welded or flanged.' },
    { id: 'fabricated', cat: 'fittings', name: 'Fabricated', count: 236, shape: 'fab', desc: 'Large-diameter tees, crosses and bends from pipe segments.' },
    { id: 'saddles', cat: 'fittings', name: 'Saddles & tapping', count: 49, shape: 'saddle', desc: 'Branch saddles and tapping tees for live mains.' },
    { id: 'pipe', cat: 'pipes', name: 'Pipes', count: 281, shape: 'pipe', desc: '' },
    { id: 'flange', cat: 'flanges', name: 'Flanges', count: 150, shape: 'flange', desc: '' },
    { id: 'gasket', cat: 'gaskets', name: 'Gaskets', count: 70, shape: 'gasket', desc: '' }
  ];
  const S5 = ['SDR7.4', 'SDR9', 'SDR11', 'SDR17', 'SDR26'];
  const fam = (id, name, sub, conn, shape, count, dn, cls, prefix, desc) => ({ id, name, sub, conn, shape, count, dn, cls, prefix, desc });
  const F = [
    fam('elbow90', 'Elbow 90° Long Spigot', 'spigot', 'Butt fusion', 'elbow90', 73, [20, 630], S5, 'G9P', 'Right-angle change of direction for pressurised water, gas and industrial networks. Long spigots allow re-facing and re-fusion.'),
    fam('elbow45', 'Elbow 45° Long Spigot', 'spigot', 'Butt fusion', 'elbow45', 75, [20, 630], S5, 'G4P', 'Gentle 45° direction change with long spigot ends.'),
    fam('tee90', 'Tee 90° Long Spigot', 'spigot', 'Butt fusion', 'tee', 64, [20, 630], S5, 'TP', 'Equal 90° branch for PE pipe networks.'),
    fam('rtee90', 'Reduced Tee 90° Long Spigot', 'spigot', 'Butt fusion', 'rtee', 160, [63, 630], S5, 'RTP', '90° branch with a smaller outlet for reduced branch lines.'),
    fam('tee45', 'Tee 45° Long Spigot', 'spigot', 'Butt fusion', 'tee45', 12, [63, 315], ['SDR11', 'SDR17'], 'T4P', '45° branch for low-turbulence take-offs.'),
    fam('y', 'Y Long Spigot', 'spigot', 'Butt fusion', 'y', 3, [110, 225], ['SDR11'], 'YP', 'Symmetrical Y branch for merging or splitting flows.'),
    fam('cross', 'Cross Long Spigot', 'spigot', 'Butt fusion', 'cross', 41, [63, 400], ['SDR11', 'SDR17'], 'XP', 'Four-way equal cross for distribution manifolds.'),
    fam('rcross', 'Reduced Cross Long Spigot', 'spigot', 'Butt fusion', 'cross', 1, [160, 160], ['SDR11'], 'RXP', 'Four-way cross with reduced branch outlets.'),
    fam('reducerL', 'Reducer Long Spigot', 'spigot', 'Butt fusion', 'reducer', 151, [25, 630], S5, 'RP', 'Concentric PE reducer with long spigot ends.'),
    fam('reducerS', 'Reducer Short Spigot', 'spigot', 'Butt fusion', 'reducer', 156, [25, 630], S5, 'RS', 'Concentric PE reducer with short spigot ends.'),
    fam('stubL', 'Flange Adaptor Long Spigot', 'spigot', 'Butt fusion', 'stub', 70, [20, 630], ['SDR11', 'SDR17'], 'FAP', 'PE stub end for backing-ring flange joints.'),
    fam('stubS', 'Flange Adaptor Short Spigot', 'spigot', 'Butt fusion', 'stub', 76, [20, 630], ['SDR11', 'SDR17'], 'FAS', 'Compact stub end for backing-ring flanged connections.'),
    fam('capL', 'End Cap Long Spigot', 'spigot', 'Butt fusion', 'cap', 62, [20, 630], S5, 'CAP', 'Pressure-rated PE end cap with long spigot.'),
    fam('capS', 'End Cap Short Spigot', 'spigot', 'Butt fusion', 'cap', 14, [63, 250], ['SDR11'], 'CAS', 'Pressure-rated PE end cap with short spigot.'),
    fam('efCoupler', 'Electrofusion Coupler', 'electrofusion', 'Electrofusion', 'coupler', 96, [20, 630], ['SDR11', 'SDR17'], 'EFC', 'Straight coupler with embedded coil and fusion indicators.'),
    fam('efElbow', 'Electrofusion Elbow 90°', 'electrofusion', 'Electrofusion', 'elbow90', 30, [20, 250], ['SDR11'], 'EFE', '90° electrofusion elbow for tight spaces.'),
    fam('efElbow45', 'Electrofusion Elbow 45°', 'electrofusion', 'Electrofusion', 'elbow45', 18, [20, 250], ['SDR11'], 'EFF', '45° electrofusion elbow for gentle direction changes.'),
    fam('efTee', 'Electrofusion Tee 90°', 'electrofusion', 'Electrofusion', 'tee', 52, [20, 250], ['SDR11'], 'EFT', 'Equal tee with three fusion zones.'),
    fam('efReducer', 'Electrofusion Reducer', 'electrofusion', 'Electrofusion', 'reducer', 64, [25, 250], ['SDR11'], 'EFR', 'Concentric electrofusion reducer.'),
    fam('efCap', 'Electrofusion Cap', 'electrofusion', 'Electrofusion', 'cap', 44, [20, 250], ['SDR11'], 'EFK', 'Electrofusion end cap for line terminations.'),
    fam('trMale', 'Transition PE/Brass Threaded Male', 'transition', 'Threaded', 'transition', 46, [20, 110], ['SDR11'], 'TBM', 'PE spigot to brass male BSP thread.'),
    fam('trFemale', 'Transition PE/Brass Threaded Female', 'transition', 'Threaded', 'transition', 38, [20, 110], ['SDR11'], 'TBF', 'PE spigot to brass female BSP thread.'),
    fam('trSteel', 'Transition Fitting PE/Steel', 'transition', 'Welded', 'transition', 35, [32, 315], ['SDR11'], 'TSW', 'PE to carbon steel for welded connections.'),
    fam('fabTee', 'Fabricated Tee 90°', 'fabricated', 'Butt fusion', 'fab', 88, [250, 1200], ['SDR11', 'SDR17', 'SDR26'], 'FBT', 'Segment-welded equal tee for large mains.'),
    fam('fabBend', 'Fabricated Bend 90°', 'fabricated', 'Butt fusion', 'elbow90', 96, [250, 1200], ['SDR11', 'SDR17', 'SDR26'], 'FBB', 'Mitred segment bend for large diameters.'),
    fam('fabCross', 'Fabricated Cross', 'fabricated', 'Butt fusion', 'cross', 52, [315, 1200], ['SDR11', 'SDR17'], 'FBX', 'Segment-welded four-way cross.'),
    fam('saddle', 'Branch Saddle', 'saddles', 'Electrofusion', 'saddle', 20, [63, 630], ['SDR11'], 'SBS', 'Branch saddle for new off-takes on mains.'),
    fam('tapTee', 'Tapping Tee', 'saddles', 'Electrofusion', 'saddle', 18, [40, 315], ['SDR11'], 'STT', 'Tapping tee with cutter for live connections.'),
    fam('tapValve', 'Tapping Valve', 'saddles', 'Electrofusion', 'saddle', 11, [63, 250], ['SDR11'], 'STV', 'Tapping valve with extension spindle for buried service connections.'),
    fam('pePipe', 'PE100 Pipe, 6 m', 'pipe', 'Butt fusion', 'pipe', 236, [20, 800], S5, 'PP', 'Straight PE100 pipe for water, gas and industrial mains.'),
    fam('pvcPipe', 'uPVC Pressure Pipe, 6 m', 'pipe', 'Solvent', 'pipe', 45, [20, 400], ['PN10', 'PN16'], 'UP', 'uPVC pressure pipe with socket ends.'),
    fam('flZinc', 'Backing Ring, Zinc-coated Steel', 'flange', 'Flanged', 'flange', 60, [20, 630], ['PN10', 'PN16'], 'BRZ', 'Hot-dip zinc coated backing ring for stub ends.'),
    fam('flPP', 'Backing Ring, PP-coated Steel', 'flange', 'Flanged', 'flange', 50, [20, 630], ['PN10', 'PN16'], 'BRP', 'Polypropylene-coated steel for corrosive soils.'),
    fam('flDI', 'Backing Ring, Ductile Iron', 'flange', 'Flanged', 'flange', 40, [63, 630], ['PN10', 'PN16', 'PN25'], 'BRD', 'Ductile iron ring for high pressure classes.'),
    fam('gasket', 'EPDM Flange Gasket', 'gasket', 'Flanged', 'gasket', 70, [20, 630], ['SDR7.4', 'SDR11', 'SDR17'], 'GK', 'EPDM gasket sized to the stub-end SDR.')
  ];
  const IMG = { rcross: 'cross', efElbow: 'efElbow90', trMale: 'trBrass', trFemale: 'trBrass', pePipe: 'pipe', pvcPipe: 'pipe', flZinc: 'flange', flPP: 'flange', flDI: 'flange' };
  const CIMG = { pipes: 'pipe', fittings: 'elbow90', flanges: 'flange', gaskets: 'gasket', spigot: 'elbow90', electrofusion: 'efCoupler', transition: 'trBrass', fabricated: 'fabBend', saddles: 'tapTee', pipe: 'pipe', flange: 'flange', gasket: 'gasket' };
  const photo = x => 'img/' + (typeof x === 'string' ? (CIMG[x] || x) : (IMG[x.id] || x.id)) + '.webp';
  const sub = id => SUBS.find(s => s.id === id);
  F.forEach(f => { f.cat = sub(f.sub).cat; f.subName = sub(f.sub).name; f.tags = ' ' + (f.name + ' ' + f.subName + ' ' + f.conn + ' ' + f.shape + ' ' + f.cat).toLowerCase().replace(/[^a-z0-9°]+/g, ' ') + ' '; });
  const fam$ = id => F.find(f => f.id === id);

  const clsPN = c => c.startsWith('SDR') ? SDR[c.slice(3)].pn : +c.slice(2);
  const clsLabel = c => c.startsWith('SDR') ? `SDR ${c.slice(3)} · PN ${SDR[c.slice(3)].pn}` : `PN ${c.slice(2)}`;
  const letter = c => c.startsWith('SDR') ? SDR[c.slice(3)].l : PNL[+c.slice(2)] || 'C';
  const pad = n => String(n).padStart(3, '0');
  const REAL = { 'SDR7.4': [25, 400], 'SDR9': [63, 630, [140, 180, 450, 560]], 'SDR11': [20, 630, [450, 560]], 'SDR17': [63, 400, [450]], 'SDR26': [[280, 400]] };

  function sizes(f, c) {
    if (f.id === 'elbow90') {
      const r = REAL[c];
      if (Array.isArray(r[0])) return r[0];
      return DN.filter(d => d >= r[0] && d <= r[1] && !(r[2] || []).includes(d));
    }
    let lo = f.dn[0], hi = f.dn[1];
    if (c === 'SDR7.4') hi = Math.min(hi, 400);
    if (c === 'SDR26') lo = Math.max(lo, 110);
    if (c === 'SDR17' || c === 'SDR9') lo = Math.max(lo, 63);
    return DN.filter(d => d >= lo && d <= hi);
  }
  const code = (f, dn, c) => f.prefix + pad(dn) + letter(c);
  function skus(f) { const out = []; f.cls.forEach(c => sizes(f, c).forEach(dn => out.push({ f, dn, c, code: code(f, dn, c) }))); return out; }
  let IDX = null;
  const index = () => IDX || (IDX = new Map(F.flatMap(skus).map(s => [s.code, s])));
  const byCode = c => index().get(String(c).toUpperCase().trim());
  const allSkus = () => [...index().values()];

  function dims(f, dn, c) {
    if (f.id === 'elbow90' && dn === 50 && c === 'SDR7.4') return { h: 57, z: 91, w: 0.17 };
    const sdr = c.startsWith('SDR') ? +c.slice(3) : 11;
    const k = { elbow90: [1.14, 1.82], elbow45: [1.1, 1.2], tee: [1.1, 2.2], rtee: [1.1, 2.2], cross: [1.1, 2.2], reducer: [1.4, 1.6], cap: [0.9, 1.0], stub: [1.2, 1.5] }[f.shape] || [1.1, 1.6];
    const h = Math.round(dn * k[0]), z = Math.round(dn * k[1]);
    const w = +(0.17 * (dn / 50) ** 3 * (7.4 / sdr) ** 0.85 * (k[1] / 1.82)).toFixed(dn < 90 ? 2 : 1);
    return { h, z, w };
  }

  /* ---------- drawings ---------- */
  const circ = (cx, cy, r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;
  const SH = {
    elbow90: { d: 'M22 114V64a42 42 0 0 1 42-42h50v32H64a10 10 0 0 0-10 10v50z', f: [[38, 114, 16, 4.5, 0], [114, 38, 16, 4.5, 90]] },
    elbow45: { d: 'M30 114V72l38-38 22 22-28 28v30z', f: [[46, 114, 16, 4.5, 0], [79, 45, 15.5, 4.5, 45]] },
    tee: { d: 'M6 34h108v34H76v46H44V68H6z', f: [[6, 51, 17, 4.5, 90], [114, 51, 17, 4.5, 90], [60, 114, 16, 4.5, 0]] },
    rtee: { d: 'M6 34h108v34H71v46H49V68H6z', f: [[6, 51, 17, 4.5, 90], [114, 51, 17, 4.5, 90], [60, 114, 11, 3.5, 0]] },
    tee45: { d: 'M6 28h108v32H88l22 22-20 20-38-38V60H6z', f: [[6, 44, 16, 4.5, 90], [114, 44, 16, 4.5, 90], [100, 92, 14, 4, 135]] },
    y: { d: 'M44 114V76L14 36l24-16 22 30 22-30 24 16-30 40v38z', f: [[60, 114, 16, 4.5, 0], [26, 28, 14.5, 4, -34], [94, 28, 14.5, 4, 34]] },
    cross: { d: 'M44 6h32v38h38v32H76v38H44V76H6V44h38z', f: [[60, 6, 16, 4.5, 0], [60, 114, 16, 4.5, 0], [6, 60, 16, 4.5, 90], [114, 60, 16, 4.5, 90]] },
    reducer: { d: 'M26 12h68v34L76 66v48H44V66L26 46z', f: [[60, 12, 34, 6, 0], [60, 114, 16, 4.5, 0]] },
    cap: { d: 'M28 24h64v72q0 16-16 16H44q-16 0-16-16z', f: [[60, 24, 32, 6, 0]] },
    stub: { d: 'M40 10h40v76h20v26H20V86h20z', f: [[60, 10, 20, 5, 0]] },
    coupler: { d: 'M14 36h92a8 8 0 0 1 8 8v32a8 8 0 0 1-8 8H14a8 8 0 0 1-8-8V44a8 8 0 0 1 8-8z', extra: '<rect x="28" y="24" width="10" height="13" rx="2"/><rect x="82" y="24" width="10" height="13" rx="2"/>', label: [46, 52, 28, 16], f: [[6, 60, 22, 4.5, 90], [114, 60, 22, 4.5, 90]] },
    pipe: { d: 'M6 44h104v32H6z', f: [[110, 60, 16, 6, 90], [6, 60, 16, 6, 90]] },
    flange: { d: circ(60, 60, 48) + circ(60, 60, 24) + [0, 1, 2, 3, 4, 5, 6, 7].map(i => circ(60 + 36 * Math.cos(i * Math.PI / 4 + 0.39), 60 + 36 * Math.sin(i * Math.PI / 4 + 0.39), 5)).join(''), metal: 1, f: [] },
    gasket: { d: circ(60, 60, 44) + circ(60, 60, 30), f: [] },
    saddle: { d: 'M4 74h112v30H4zM28 74q32-18 64 0zM50 20h20v48H50z', f: [[60, 20, 10, 3, 0], [116, 89, 15, 4.5, 90]] },
    transition: { d: 'M42 8h36v62H42z', brass: 'M46 70h28v42H46z', f: [[60, 8, 18, 4.5, 0]] },
    fab: { d: 'M6 32h108v38H79v44H41V70H6z', seams: 'M34 32v38M86 32v38M41 92h38', f: [[6, 51, 19, 4.5, 90], [114, 51, 19, 4.5, 90], [60, 114, 19, 4.5, 0]] }
  };
  const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <linearGradient id="epPE" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a4a4c"/><stop offset=".45" stop-color="#1c1c1e"/><stop offset="1" stop-color="#050506"/></linearGradient>
  <linearGradient id="epMetal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eef0f2"/><stop offset=".5" stop-color="#b9bec5"/><stop offset="1" stop-color="#7b8189"/></linearGradient>
  <linearGradient id="epBrass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9a7728"/><stop offset=".4" stop-color="#f1d27a"/><stop offset="1" stop-color="#8f6c20"/></linearGradient>
  <radialGradient id="epShade" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs></svg>`;
  function draw(shape, mode = 'solid') {
    const s = SH[shape] || SH.elbow90;
    const face = ([x, y, rx, ry, rot]) => {
      const t = `transform="rotate(${rot} ${x} ${y})"`;
      return mode === 'line'
        ? `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${t}/>`
        : `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${t} fill="#3d3d40"/><ellipse cx="${x}" cy="${y}" rx="${rx * .72}" ry="${ry * .62}" ${t} fill="#020203"/>`;
    };
    if (mode === 'line') {
      return `<svg viewBox="0 0 120 120" class="ep-line" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="${s.d}" fill-rule="evenodd"/>${s.brass ? `<path d="${s.brass}"/>` : ''}${s.extra || ''}${s.seams ? `<path d="${s.seams}" stroke-dasharray="3 3"/>` : ''}${s.f.map(face).join('')}</svg>`;
    }
    const fill = s.metal ? 'url(#epMetal)' : 'url(#epPE)';
    return `<svg viewBox="0 0 120 124" class="ep-solid" aria-hidden="true"><ellipse cx="60" cy="118" rx="46" ry="5" fill="url(#epShade)"/>
      <path d="${s.d}" fill="${fill}" fill-rule="evenodd" stroke="#fff" stroke-opacity=".14"/>
      ${s.brass ? `<path d="${s.brass}" fill="url(#epBrass)"/><path d="M46 78h28M46 86h28M46 94h28M46 102h28" stroke="#6b4f12" stroke-opacity=".5"/>` : ''}
      ${s.extra ? `<g fill="#2b2b2e">${s.extra}</g>` : ''}${s.label ? `<rect x="${s.label[0]}" y="${s.label[1]}" width="${s.label[2]}" height="${s.label[3]}" rx="2" fill="#e9e6df" opacity=".85"/>` : ''}
      ${s.seams ? `<path d="${s.seams}" stroke="#fff" stroke-opacity=".22" fill="none"/>` : ''}
      <path d="${s.d}" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="1" fill-rule="evenodd" transform="translate(-1 -1)"/>
      ${s.f.map(face).join('')}</svg>`;
  }
  /* 2-D technical sheet: outline with dimension lines that update with the size */
  function tech(f, d, dn) {
    const s = SH[f.shape] || SH.elbow90;
    return `<svg viewBox="-34 -20 200 168" class="ep-tech" fill="none" stroke="currentColor" aria-label="2D drawing">
      <defs><marker id="epAr" viewBox="0 0 8 8" refX="4" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 7 4 0 7z" fill="currentColor" stroke="none"/></marker></defs>
      <path d="M-30 60H150M60 -16V140" stroke-dasharray="6 3 1 3" stroke-width=".6" opacity=".55"/>
      <path d="${s.d}" stroke-width="1.6" fill-rule="evenodd" class="ep-tech-body"/>
      ${s.f.map(([x, y, rx, ry, r]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${r} ${x} ${y})" stroke-width="1"/>`).join('')}
      <g stroke-width=".8"><path d="M6 128H114" marker-start="url(#epAr)" marker-end="url(#epAr)"/><path d="M6 118v16M114 118v16" opacity=".6"/>
      <path d="M134 10V114" marker-start="url(#epAr)" marker-end="url(#epAr)"/><path d="M122 10h18M122 114h18" opacity=".6"/></g>
      <g fill="currentColor" stroke="none" font-size="9" font-family="inherit" text-anchor="middle">
      <text x="60" y="144" class="ep-dim">z = ${d.z} mm</text><text x="150" y="64" class="ep-dim" transform="rotate(-90 150 64)">h = ${d.h} mm</text>
      <text x="-14" y="2" text-anchor="start" class="ep-dim">dn ${dn}</text></g></svg>`;
  }

  /* ---------- search ---------- */
  const KW = [[/elbow|bend/, 'elbow'], [/\btees?\b/, 'tee'], [/reduc/, 'reduc'], [/\bcaps?\b|end ?cap/, 'cap'], [/stub|adapt/, 'adaptor'], [/coupl|sleeve|socket/, 'coupler'], [/electro|\bef\b/, 'electrofusion'], [/flange|backing/, 'flange'], [/gasket|seal/, 'gasket'], [/saddle|tapping/, 'saddle'], [/cross/, 'cross'], [/\by\b|wye/, ' y '], [/pipe/, 'pipe'], [/brass|thread/, 'brass'], [/steel/, 'steel'], [/fabricat/, 'fabricated'], [/upvc|pvc/, 'upvc'], [/short/, 'short'], [/long/, 'long']];
  function parse(q) {
    const t = ' ' + q.toLowerCase().replace(/[ø×x*]/g, m => m === 'ø' ? ' ' : ' x ') + ' ';
    const p = { kw: [], dn: [], pn: null, sdr: null, angle: null, code: null, q };
    const cm = q.trim().match(/^[a-z]{1,4}\d?[a-z]?\d{3}[a-z]$/i); if (cm && byCode(cm[0])) p.code = byCode(cm[0]);
    let m; if ((m = t.match(/pn\s?(\d+)/))) p.pn = +m[1];
    if ((m = t.match(/sdr\s?([\d.]+)/))) p.sdr = m[1];
    if ((m = t.match(/(45|90)\s?(°|deg)/))) p.angle = +m[1];
    KW.forEach(([re, k]) => { if (re.test(t)) p.kw.push(k); });
    const rest = t.replace(/pn\s?\d+|sdr\s?[\d.]+|(45|90)\s?(°|deg)/g, ' ');
    const nums = [...rest.matchAll(/(?:dn|od)?\s?(\d{2,4})\s?(?:mm)?\b/g)].map(x => +x[1]);
    nums.forEach((n, i) => {
      if (n === 45 && !p.angle) { p.angle = 45; return; }
      if (n === 90 && !p.angle && (p.kw.includes('elbow') || p.kw.includes('tee')) && (nums.length > 1 && i === 0)) { p.angle = 90; return; }
      if (DN.includes(n)) p.dn.push(n);
    });
    if (p.pn && !p.sdr) { const e = Object.entries(SDR).find(([, v]) => v.pn === p.pn); if (e) p.sdrFromPn = e[0]; }
    return p;
  }
  function famMatch(f, p) {
    let s = 1;
    for (const k of p.kw) { if (k === 'long' || k === 'short') { if (!f.tags.includes(k)) return 0; continue; } if (!f.tags.includes(' ' + k.trim()) && !(k === 'elbow' && f.tags.includes(' bend'))) return 0; s += 3; }
    if (p.angle && !f.name.includes(p.angle + '°')) return 0;
    if (p.dn.length && (p.dn[0] < f.dn[0] || p.dn[0] > f.dn[1])) return 0;
    if (p.pn && !f.cls.some(c => clsPN(c) === p.pn)) return 0;
    if (p.sdr && !f.cls.includes('SDR' + p.sdr)) return 0;
    const words = p.q.toLowerCase().split(/[^a-z]+/).filter(w => w.length > 2 && !/^(pn|sdr|mm|dn|od)$/.test(w));
    for (const w of words) { if (f.tags.includes(w) || f.desc.toLowerCase().includes(w)) s += 1; else if (!KW.some(([re]) => re.test(w))) s -= 2; }
    return s > 0 ? s + f.count / 1000 : 0;
  }
  function pickCls(f, p) {
    if (p.sdr && f.cls.includes('SDR' + p.sdr)) return 'SDR' + p.sdr;
    if (p.pn) { const c = f.cls.find(c => clsPN(c) === p.pn); if (c) return c; }
    return f.cls.includes('SDR11') ? 'SDR11' : f.cls[0];
  }
  function search(q) {
    if (!q.trim()) return { p: null, fams: [], skus: [] };
    const p = parse(q);
    if (p.code) return { p, fams: [p.code.f], skus: [p.code] };
    const fams = F.map(f => [f, famMatch(f, p)]).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]).map(x => x[0]);
    const sk = [];
    if (p.dn.length) fams.slice(0, 6).forEach(f => { const c = pickCls(f, p); if (sizes(f, c).includes(p.dn[0])) sk.push({ f, dn: p.dn[0], c, code: code(f, p.dn[0], c) }); });
    const pre = q.trim().toUpperCase(); if (pre.length >= 3 && /\d/.test(pre)) allSkus().filter(s => s.code.startsWith(pre)).slice(0, 4).forEach(s => sk.push(s));
    if (!p.kw.length && sk.length && !p.dn.length) { const u = [...new Set(sk.map(s => s.f))]; return { p, fams: u, skus: sk.slice(0, 5) }; }
    return { p, fams, skus: sk.slice(0, 5) };
  }

  /* ---------- quote store ---------- */
  const Q = {
    items: [],
    load() { try { this.items = JSON.parse(localStorage.getItem('epQuote') || '[]').filter(i => byCode(i.code)); } catch (e) { this.items = []; } },
    save() { try { localStorage.setItem('epQuote', JSON.stringify(this.items)); } catch (e) {} document.dispatchEvent(new CustomEvent('quote')); },
    add(c, n = 1) { const i = this.items.find(x => x.code === c); i ? i.qty += n : this.items.push({ code: c, qty: n }); this.save(); },
    set(c, n) { const i = this.items.find(x => x.code === c); if (i) i.qty = Math.max(1, n); this.save(); },
    remove(c) { this.items = this.items.filter(x => x.code !== c); this.save(); },
    clear() { this.items = []; this.save(); },
    count() { return this.items.reduce((a, b) => a + b.qty, 0); }
  };
  Q.load();


  /* ---------- icons + shared quotation panel ---------- */
  const ICONS = {
    trash: '<path d="M4 6h12M8 6V4.5h4V6M6 6l.8 10.5h6.4L14 6"/>', minus: '<path d="M5 10h10"/>', plus: '<path d="M10 5v10M5 10h10"/>',
    doc: '<path d="M5 2.5h7l3.5 3.5v11.5H5z"/><path d="M11.5 2.5V6.5H15.5M7.5 10.5h5M7.5 13.5h3.5"/>', send: '<path d="M3 10 17 3l-4 14-3-6z"/><path d="m10 11 7-8"/>',
    clock: '<circle cx="10" cy="10" r="7"/><path d="M10 6v4l2.5 2"/>', lines: '<path d="M4 6h12M4 10h12M4 14h8"/>', box: '<path d="M3 6.5 10 3l7 3.5v7L10 17l-7-3.5z"/><path d="M3 6.5 10 10l7-3.5M10 10v7"/>',
    building: '<path d="M4 17V4h8v13M12 8h4v9M2.5 17h15M7 7h2M7 10h2M7 13h2"/>', mail: '<rect x="3" y="5" width="14" height="10" rx="1.5"/><path d="m3.5 6 6.5 5 6.5-5"/>',
    pin: '<path d="M10 17s5-4.6 5-8.5a5 5 0 0 0-10 0C5 12.4 10 17 10 17z"/><circle cx="10" cy="8.5" r="1.8"/>', check: '<path d="m5 10 3.5 3.5L15 7"/>',
    upload: '<path d="M10 13V4M6.5 7.5 10 4l3.5 3.5M4 14v2.5h12V14"/>', back: '<path d="M12 5 7 10l5 5"/>', search: '<circle cx="9" cy="9" r="5.5"/><path d="m13.5 13.5 3.5 3.5"/>',
    copy: '<rect x="7" y="7" width="9" height="10" rx="1.5"/><path d="M4 13V4.5A1.5 1.5 0 0 1 5.5 3H13"/>', truck: '<path d="M2.5 5h9v8h-9zM11.5 8h3l2.5 2.5V13h-5.5"/><circle cx="6" cy="14.5" r="1.5"/><circle cx="14" cy="14.5" r="1.5"/>',
    ruler: '<path d="M3 13 13 3l4 4L7 17z"/><path d="m6 10 1.5 1.5M8.5 7.5 10 9M11 5l1.5 1.5"/>', x: '<path d="M5 5l10 10M15 5 5 15"/>'
  };
  const ic = (n, z = 18) => `<svg class="ic-${n}" width="${z}" height="${z}" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ''}</svg>`;
  const QCSS = `.q-it{display:grid;grid-template-columns:56px minmax(0,1fr) auto;gap:12px;align-items:center;padding:12px 0;border-bottom:1px solid var(--line);animation:qin .35s cubic-bezier(.2,.8,.2,1)}
@keyframes qin{from{opacity:0;transform:translateX(16px)}}
.q-th{width:56px;height:56px;border-radius:12px;background:var(--qtile);border:1px solid var(--line);display:grid;place-items:center;overflow:hidden;flex:none}
.q-th img{max-width:84%;max-height:84%;mix-blend-mode:multiply}
.q-th.big{width:120px;height:120px;border-radius:22px;margin:0 auto 14px}
.q-tx{line-height:1.3;min-width:0}.q-tx b{display:block;font:600 13.5px ui-monospace,"JetBrains Mono","Geist Mono",Menlo,monospace;letter-spacing:.02em}
.q-tx span{display:block;font-size:12.5px;color:var(--mute);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.q-meta{display:flex!important;align-items:center;gap:5px;margin-top:2px}
.q-act{display:flex;flex-direction:column;align-items:end;gap:6px}
.q-qty{display:flex;align-items:center;border:1px solid var(--line);border-radius:999px;height:34px}
.q-qty button{width:32px;height:32px;border:0;background:none;display:grid;place-items:center;color:var(--ink);border-radius:50%;cursor:pointer}
.q-qty button:hover{background:var(--line)}
.q-qty input{width:34px;border:0;background:none;text-align:center;font:600 13px ui-monospace,Menlo,monospace;outline:0;color:var(--ink)}
.q-rm{display:inline-flex;align-items:center;gap:5px;border:0;background:none;color:var(--mute);font-size:12px;padding:4px 2px;cursor:pointer;transition:color .2s}
.q-rm:hover{color:#c2412d}
.q-sum{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:13px;color:var(--mute);margin-bottom:12px}
.q-sum span{display:inline-flex;align-items:center;gap:6px}
.q-row{display:flex;gap:8px}.q-row .btn{min-height:46px;width:auto!important;flex:none;white-space:nowrap}.q-row .btn.pri,.q-row .btn[style*="flex:1"]{flex:1}
.q-row .btn svg,.q-done .btn svg{flex:none}
.q-empty,.q-done{text-align:center;padding:40px 8px;color:var(--mute);font-size:14.5px}
.q-empty h3,.q-done h3{color:var(--ink);font-size:22px;margin:0 0 6px}
.q-ok{width:64px;height:64px;border-radius:50%;display:grid;place-items:center;margin:0 auto 14px;background:var(--gold);color:#17120a;animation:qpop .5s cubic-bezier(.2,.8,.2,1)}
@keyframes qpop{from{transform:scale(.6);opacity:0}}
.q-next{list-style:none;padding:0;margin:20px 0 0;text-align:left;display:grid;gap:8px}
.q-next li{display:flex;gap:10px;align-items:center;border:1px solid var(--line);border-radius:12px;padding:10px 12px;color:var(--ink);font-size:14px}
.q-next svg{color:var(--gold);flex:none}
.q-note{display:flex;gap:8px;align-items:center;color:var(--mute);font-size:14px;margin:14px 0}
.q-form{display:grid;gap:12px}.q-form label{display:grid;gap:5px;font-size:13px;font-weight:500;color:var(--ink)}
.q-in{display:flex;align-items:center;gap:10px;border:1px solid var(--line);border-radius:12px;padding:0 12px;background:var(--bg);transition:border-color .2s}
.q-in:focus-within{border-color:var(--gold)}.q-in svg{color:var(--mute);flex:none}
.q-in input{flex:1;border:0!important;outline:0;background:none!important;height:44px;font-size:16px;color:var(--ink);padding:0!important}
.q-small{font-size:12.5px;color:var(--mute)}
.q-head{display:flex;align-items:center;gap:10px}.q-head .q-hi{width:36px;height:36px;border-radius:10px;background:var(--gold);color:#17120a;display:grid;place-items:center}
.q-head small{display:block;font-size:12.5px;color:var(--mute);font-weight:400;letter-spacing:0}`;
  function quoteView(state) {
    const items = Q.items, n = Q.count(), th = x => `<span class="q-th"><img src="${photo(x)}" alt=""></span>`;
    if (state === 'done') return { body: `<div class="q-done"><span class="q-ok">${ic('check', 28)}</span><h3>Request ready</h3><p>On the live site this goes to the Epsilon sales team. This prototype doesn't send anything.</p><ul class="q-next"><li>${ic('mail')}Confirmation to your work email</li><li>${ic('clock')}Commercial pricing within 1 business day</li><li>${ic('truck')}Dispatch to Cairo, Giza or Alexandria</li></ul></div>`, foot: `<div class="q-row"><button class="btn" id="qAgain" style="flex:1">${ic('back')}Back to quotation</button></div>` };
    if (!items.length) return { body: `<div class="q-empty">${th('elbow90').replace('q-th', 'q-th big')}<h3>Your quotation is empty</h3><p>Add fittings from any product page, or import a bill of quantities.</p></div>`, foot: `<div class="q-row"><a class="btn" href="#catalog" id="qBrowse" style="flex:1">${ic('search')}Browse</a><a class="btn" href="#boq" id="qBoq" style="flex:1">${ic('upload')}Import BOQ</a></div>` };
    if (state === 'form') return { body: `<p class="q-note">${ic('lines')}${items.length} line${items.length > 1 ? 's' : ''} · ${n} pieces. Where should we send the quote?</p><form class="q-form" id="qf"><label>Company<span class="q-in">${ic('building')}<input required value="Nile Utilities Contracting"></span></label><label>Work email<span class="q-in">${ic('mail')}<input type="email" required value="procurement@example.com"></span></label><label>Project or site<span class="q-in">${ic('pin')}<input value="New Cairo water main, phase 2"></span></label></form><p class="q-small">Sample details filled in for the prototype.</p>`, foot: `<div class="q-row"><button class="btn" id="qBack">${ic('back')}Back</button><button class="btn pri" id="qSend" style="flex:1">${ic('send')}Send request</button></div>` };
    return {
      body: items.map(i => { const s = byCode(i.code); return `<div class="q-it">${th(s.f)}<div class="q-tx"><b>${s.code}</b><span>${esc(s.f.name)}</span><span class="q-meta">${ic('ruler', 13)}dn ${s.dn} · ${clsLabel(s.c)}</span></div><div class="q-act"><div class="q-qty"><button data-qd="${s.code}|-1" aria-label="Fewer">${ic('minus', 14)}</button><input value="${i.qty}" data-qi="${s.code}" inputmode="numeric" aria-label="Quantity of ${s.code}"><button data-qd="${s.code}|1" aria-label="More">${ic('plus', 14)}</button></div><button class="q-rm" data-rm="${s.code}" aria-label="Remove ${s.code}">${ic('trash', 15)}Remove</button></div></div>`; }).join(''),
      foot: `<div class="q-sum"><span>${ic('lines', 16)}${items.length} line${items.length > 1 ? 's' : ''}</span><span>${ic('box', 16)}${n} pcs</span><span>${ic('clock', 16)}Priced in 1 business day</span></div><div class="q-row"><button class="btn" id="qCopy">${ic('copy')}Copy</button><button class="btn pri" id="qReq" style="flex:1">${ic('send')}Request quotation</button></div>`
    };
  }
  /* wires a quotation panel: body/foot elements, state getter/setter, close + toast callbacks */
  function bindQuote({ root, body, foot, get, set, close, toast }) {
    const render = () => { const v = quoteView(get()); body.innerHTML = v.body; foot.innerHTML = v.foot; };
    root.addEventListener('click', e => {
      const b = e.target.closest('button,a'); if (!b || !root.contains(b)) return;
      if (b.dataset.rm) { Q.remove(b.dataset.rm); toast && toast(b.dataset.rm + ' removed'); }
      else if (b.dataset.qd) { const [c, d] = b.dataset.qd.split('|'), it = Q.items.find(x => x.code === c); if (it) Q.set(c, it.qty + +d); }
      else if (b.id === 'qReq') { set('form'); render(); }
      else if (b.id === 'qBack' || b.id === 'qAgain') { set('list'); render(); }
      else if (b.id === 'qSend') { const f = root.querySelector('#qf'); if (f && !f.reportValidity()) return; Q.clear(); set('done'); render(); }
      else if (b.id === 'qBrowse' || b.id === 'qBoq') close();
      else if (b.id === 'qCopy') { const t = Q.items.map(i => { const s = byCode(i.code); return `${s.code}\t${i.qty}\t${s.f.name} dn ${s.dn}`; }).join('\n'); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast && toast('Quotation copied, ready to paste into Excel'), () => toast && toast('Copy is blocked here')); }
    });
    root.addEventListener('change', e => { if (e.target.dataset.qi) Q.set(e.target.dataset.qi, parseInt(e.target.value) || 1); });
    return render;
  }
  (() => { if (typeof document === 'undefined' || !document.head || !document.createElement) return; const st = document.createElement('style'); st.textContent = QCSS; document.head.appendChild(st); })();

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  /* FLIP: animate children of a container from old to new positions */
  function flip(box, render) {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const old = new Map([...box.children].map(el => [el.dataset.k, el.getBoundingClientRect()]));
    render();
    if (reduce) return;
    [...box.children].forEach((el, i) => {
      const o = old.get(el.dataset.k), n = el.getBoundingClientRect();
      if (o) { const dx = o.left - n.left, dy = o.top - n.top; if (dx || dy) el.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' }); }
      else el.animate([{ opacity: 0, transform: 'scale(.96) translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 380, delay: Math.min(i * 18, 240), easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
    });
  }
  /* item flies from a source element to the quote button */
  function fly(fromEl, toEl, html) {
    if (!fromEl || !toEl || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const a = fromEl.getBoundingClientRect(), b = toEl.getBoundingClientRect();
    const g = document.createElement('div'); g.className = 'ep-fly'; g.innerHTML = html;
    Object.assign(g.style, { position: 'fixed', left: a.left + a.width / 2 - 36 + 'px', top: a.top + a.height / 2 - 36 + 'px', width: '72px', height: '72px', zIndex: 999, pointerEvents: 'none' });
    document.body.appendChild(g);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
    g.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: `translate(${dx * .5}px,${dy - 80}px) scale(.8)`, opacity: 1, offset: .55 }, { transform: `translate(${dx}px,${dy}px) scale(.2)`, opacity: .2 }], { duration: 760, easing: 'cubic-bezier(.5,0,.2,1)' }).onfinish = () => { g.remove(); toEl.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(1)' }], { duration: 360, easing: 'ease-out' }); };
  }

  return { ic, quoteView, bindQuote, photo, DN, SDR, CATS, SUBS, F, fam: fam$, sub, sizes, code, skus, byCode, allSkus, dims, draw, tech, DEFS, parse, search, pickCls, clsPN, clsLabel, Q, esc, flip, fly };
})();
