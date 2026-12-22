import React from 'react'
// Locally generated illustrated campus scenes + portraits (no network, no broken links). They are illustrative sample media,
// not photographs of real places or people. Real photos dropped into /public/images take priority (see Photo.tsx).
const hash = (s: string) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) } return h >>> 0 }
const rng = (seed: number) => () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
type P = { sky: [string, string]; far: string; a: string; b: string; trim: string; gold: string; ground: string; tree: string; night: boolean }
const PAL: P[] = [
  { sky: ['#F4E6D2', '#E7C9A6'], far: '#CDB8A2', a: '#7A2B40', b: '#5A1E30', trim: '#EFE3D0', gold: '#B99A62', ground: '#8C7A68', tree: '#6D7656', night: false },
  { sky: ['#2A1822', '#8A4254'], far: '#4E2C39', a: '#E9DDCB', b: '#C9B79F', trim: '#F8F5EF', gold: '#E0C48E', ground: '#3A2630', tree: '#3F3A33', night: true },
  { sky: ['#E3E1DC', '#F4EEE3'], far: '#C7BDB0', a: '#8A3248', b: '#641E32', trim: '#F8F5EF', gold: '#A98B55', ground: '#9A8B7C', tree: '#7C8465', night: false },
  { sky: ['#F7E8D9', '#D9B59B'], far: '#BFA08B', a: '#4B1A29', b: '#6E2A3C', trim: '#F1E5D3', gold: '#C2A46C', ground: '#7B6858', tree: '#667052', night: false },
]
export type Kind = 'campus' | 'aerial' | 'academic' | 'classroom' | 'lab' | 'library' | 'hostel' | 'sports' | 'cafeteria' | 'student-life' | 'graduation'
export const kindOf = (src: string): Kind => {
  const s = src.toLowerCase()
  const map: [string, Kind][] = [['aerial', 'aerial'], ['academic', 'academic'], ['classroom', 'classroom'], ['lab', 'lab'], ['infrastructure', 'lab'], ['library', 'library'], ['hostel', 'hostel'], ['sport', 'sports'], ['cafeteria', 'cafeteria'], ['grad', 'graduation'], ['student', 'student-life'], ['life', 'student-life'], ['fest', 'student-life']]
  for (const [k, v] of map) if (s.includes(k)) return v
  return 'campus'
}
const Person = ({ x, y, s = 1, c, h = '#2A1F22' }: { x: number; y: number; s?: number; c: string; h?: string }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle cx="0" cy="-34" r="9" fill={h} /><path d="M-12 0 q0 -24 12 -24 q12 0 12 24 z" fill={c} /></g>
export function Scene({ kind, seed, className = '', label }: { kind: Kind; seed: string; className?: string; label?: string }) {
  const hs = hash(seed + kind); const r = rng(hs); const p = PAL[(hs >>> 3) % PAL.length]; const id = 'g' + hs
  const night = p.night; const winC = night ? '#F2D79A' : '#2C1A22'
  const out: React.ReactNode[] = []
  const trees = (n: number, y = 430) => Array.from({ length: n }, (_, i) => { const x = r() * 800; const s = 0.7 + r() * 0.8; return <g key={'t' + i} transform={`translate(${x} ${y}) scale(${s})`}><rect x="-3" y="-10" width="6" height="30" fill="#4A3A30" /><circle cx="0" cy="-30" r="24" fill={p.tree} /><circle cx="-14" cy="-18" r="16" fill={p.tree} opacity=".85" /><circle cx="14" cy="-20" r="17" fill={p.tree} opacity=".9" /></g> })
  const windows = (x: number, y: number, cols: number, rows: number, w = 16, h = 24, gx = 12, gy = 14) => Array.from({ length: cols * rows }, (_, i) => { const cx = i % cols, cy = Math.floor(i / cols); const lit = night ? r() > 0.35 : r() > 0.8; return <rect key={`${x}-${y}-${i}`} x={x + cx * (w + gx)} y={y + cy * (h + gy)} width={w} height={h} rx="2" fill={lit ? '#F2D79A' : winC} opacity={night ? 1 : 0.85} /> })
  const ground = <rect key="ground" y="430" width="800" height="70" fill={p.ground} />
  if (kind === 'campus' || kind === 'academic') {
    out.push(<path key="far" d={`M0 430 V330 ${Array.from({ length: 9 }, (_, i) => `L${i * 100} ${300 + r() * 60}`).join(' ')} L800 330 V430 Z`} fill={p.far} opacity=".6" />, ground)
    out.push(<g key="main"><rect x="150" y="230" width="500" height="200" fill={p.a} /><rect x="150" y="224" width="500" height="10" fill={p.trim} /><path d="M310 230 L400 160 L490 230 Z" fill={p.b} /><path d="M326 228 L400 172 L474 228 Z" fill={p.trim} opacity=".35" /><rect x="310" y="230" width="180" height="200" fill={p.b} />
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={318 + i * 30} y="240" width="10" height="190" fill={p.trim} />)}<rect x="300" y="428" width="200" height="8" fill={p.trim} /><rect x="290" y="436" width="220" height="8" fill={p.trim} opacity=".8" />
      <rect x="378" y="80" width="44" height="100" fill={p.a} /><path d="M372 82 L400 40 L428 82 Z" fill={p.gold} /><circle cx="400" cy="112" r="12" fill={p.trim} /><path d="M400 112 V104 M400 112 H407" stroke={p.b} strokeWidth="2" />
      {windows(170, 252, 4, 3, 18, 26, 14, 14)}{windows(520, 252, 4, 3, 18, 26, 14, 14)}</g>)
    if (kind === 'academic') out.push(<g key="wing"><rect x="20" y="300" width="130" height="130" fill={p.b} /><rect x="650" y="300" width="130" height="130" fill={p.b} />{windows(36, 316, 3, 3, 18, 24, 12, 12)}{windows(666, 316, 3, 3, 18, 24, 12, 12)}</g>)
    out.push(<path key="path" d="M340 500 L460 500 L430 436 L370 436 Z" fill={p.trim} opacity=".55" />, ...trees(7 + Math.floor(r() * 4)))
    out.push(...[0, 1, 2, 3].map(i => <Person key={'p' + i} x={90 + r() * 620} y={470 + r() * 12} s={0.9} c={[p.a, p.gold, p.b, p.trim][i]} />))
  } else if (kind === 'aerial') {
    out.push(<rect key="bg" width="800" height="500" fill={night ? '#2E2A22' : '#8E9A76'} />, <rect key="quad" x="250" y="150" width="300" height="200" rx="6" fill={night ? '#3C4632' : '#A9B58C'} />)
    const blocks: number[][] = [[60, 40, 160, 90], [60, 380, 200, 80], [580, 40, 170, 100], [590, 360, 160, 100], [300, 20, 200, 80], [310, 390, 180, 70]]
    blocks.forEach(([x, y, w, h], i) => out.push(<g key={'b' + i}><rect x={x + 6} y={y + 8} width={w} height={h} fill="#00000033" /><rect x={x} y={y} width={w} height={h} fill={i % 2 ? p.b : p.a} /><rect x={x + 10} y={y + 10} width={w - 20} height={h - 20} fill={p.trim} opacity=".25" /></g>))
    out.push(<path key="paths" d="M400 150 V350 M250 250 H550 M250 150 L550 350 M550 150 L250 350" stroke={p.trim} strokeWidth="8" opacity=".7" />, <circle key="fnt" cx="400" cy="250" r="22" fill={p.gold} />, ...Array.from({ length: 34 }, (_, i) => <circle key={'a' + i} cx={r() * 800} cy={r() * 500} r={6 + r() * 9} fill={p.tree} opacity=".85" />))
  } else if (kind === 'classroom') {
    out.push(<rect key="wall" width="800" height="500" fill={night ? '#3A2630' : '#E9DDCB'} />, <rect key="board" x="200" y="60" width="400" height="150" rx="4" fill="#2F3A33" stroke={p.gold} strokeWidth="6" />, <path key="chalk" d="M230 100 H420 M230 130 H520 M230 160 H360" stroke="#EDEBE3" strokeWidth="3" opacity=".7" />, <rect key="floor" y="360" width="800" height="140" fill={p.ground} />)
    for (let row = 0; row < 3; row++) for (let col = 0; col < 5; col++) { const x = 90 + col * 135 + row * 10, y = 300 + row * 55; out.push(<g key={`d${row}${col}`}><rect x={x} y={y} width="90" height="16" rx="3" fill={p.a} /><rect x={x + 8} y={y + 16} width="6" height="30" fill={p.b} /><rect x={x + 76} y={y + 16} width="6" height="30" fill={p.b} />{r() > 0.35 && <Person x={x + 45} y={y - 4} s={0.8} c={[p.gold, p.b, p.trim][col % 3]} />}</g>) }
    out.push(...[200, 400, 600].map(x => <g key={'l' + x}><path d={`M${x} 0 V30`} stroke={p.far} strokeWidth="3" /><path d={`M${x - 26} 48 L${x - 12} 30 H${x + 12} L${x + 26} 48 Z`} fill={p.gold} /></g>))
  } else if (kind === 'lab') {
    out.push(<rect key="wall" width="800" height="500" fill={night ? '#2C2530' : '#E4DACA'} />, <rect key="floor" y="380" width="800" height="120" fill={p.ground} />)
    ;[40, 300, 560].forEach((x, i) => out.push(<g key={'bn' + i}><rect x={x} y="300" width="220" height="16" fill={p.b} /><rect x={x + 10} y="316" width="200" height="90" fill={p.a} opacity=".9" /><rect x={x + 20} y="220" width="90" height="70" rx="4" fill="#1F2A2E" stroke={p.gold} strokeWidth="4" /><path d={`M${x + 30} 270 L${x + 50} 245 L${x + 70} 258 L${x + 98} 232`} stroke="#8EE0C0" strokeWidth="3" fill="none" /><rect x={x + 55} y="290" width="20" height="10" fill={p.far} />
      {[0, 1, 2].map(k => <path key={k} d={`M${x + 130 + k * 28} 300 l-8 -24 v-24 h16 v24 z`} fill={['#D98BA0', '#E8D29A', '#9CC3B4'][(k + i) % 3]} opacity=".85" />)}</g>))
    out.push(...[0, 1, 2, 3, 4, 5].map(i => <rect key={'sh' + i} x={20 + i * 130} y="100" width="110" height="10" fill={p.b} />), <Person key="s1" x={230} y={420} c={p.trim} />, <Person key="s2" x={520} y={420} c={p.gold} />)
  } else if (kind === 'library') {
    out.push(<rect key="wall" width="800" height="500" fill="#3D1E27" />)
    for (let sh = 0; sh < 5; sh++) { const x = 20 + sh * 155; out.push(<g key={'s' + sh}><rect x={x} y="40" width="140" height="330" fill="#2B1219" />{Array.from({ length: 6 }, (_, row) => <g key={row}><rect x={x} y={90 + row * 52} width="140" height="4" fill={p.gold} opacity=".7" />{Array.from({ length: 9 }, (_, b) => <rect key={b} x={x + 6 + b * 15} y={50 + row * 52 + r() * 8} width="11" height={36 - r() * 8} fill={['#7A2B40', '#B99A62', '#E9DDCB', '#8C5A3C', '#4A5A4C', '#A99A8C'][Math.floor(r() * 6)]} />)}</g>)}</g>) }
    out.push(<rect key="fl" y="370" width="800" height="130" fill="#5A3A2C" />, <rect key="tbl" x="200" y="400" width="400" height="22" rx="4" fill="#8C6A4A" />, ...[260, 400, 540].map(x => <g key={'lp' + x}><path d={`M${x} 400 v-30 h26`} stroke={p.gold} strokeWidth="4" fill="none" /><path d={`M${x + 10} 372 h32 l-8 -14 h-16 z`} fill="#F2D79A" /></g>), <Person key="pp" x={320} y={400} c={p.gold} />, <Person key="pq" x={480} y={400} c={p.trim} />)
  } else if (kind === 'hostel') {
    out.push(<rect key="b" x="80" y="110" width="640" height="320" fill={p.a} />, <rect key="r" x="70" y="100" width="660" height="16" fill={p.b} />)
    for (let f = 0; f < 3; f++) for (let c = 0; c < 8; c++) { const x = 104 + c * 76, y = 140 + f * 98; out.push(<g key={`w${f}${c}`}><rect x={x} y={y} width="44" height="58" fill={r() > (night ? 0.3 : 0.75) ? '#F2D79A' : winC} /><rect x={x - 6} y={y + 62} width="56" height="8" fill={p.trim} /><path d={`M${x + 22} ${y} V${y + 58}`} stroke={p.trim} strokeWidth="3" /></g>) }
    out.push(ground, <rect key="door" x="368" y="360" width="64" height="70" fill={p.b} />, <rect key="canopy" x="350" y="350" width="100" height="10" fill={p.gold} />, ...trees(9), ...[0, 1, 2].map(i => <Person key={'h' + i} x={160 + i * 220 + r() * 40} y={470} c={[p.gold, p.trim, p.b][i]} />))
  } else if (kind === 'sports') {
    out.push(<rect key="f" y="260" width="800" height="240" fill={night ? '#35452F' : '#7F9A62'} />, <path key="stripes" d={Array.from({ length: 8 }, (_, i) => `M${i * 100} 260 H${i * 100 + 50} V500 H${i * 100} Z`).join(' ')} fill="#FFFFFF" opacity=".06" />,
      <rect key="line" x="60" y="300" width="680" height="170" fill="none" stroke="#F8F5EF" strokeWidth="4" opacity=".8" />, <path key="mid" d="M400 300 V470" stroke="#F8F5EF" strokeWidth="4" opacity=".8" />, <circle key="c" cx="400" cy="385" r="38" fill="none" stroke="#F8F5EF" strokeWidth="4" opacity=".8" />,
      <path key="stand" d="M0 260 L0 170 L800 170 L800 260 Z" fill={p.b} />, ...Array.from({ length: 40 }, (_, i) => <circle key={'f' + i} cx={10 + i * 20} cy={190 + (i % 3) * 22} r="6" fill={[p.gold, p.trim, p.a][i % 3]} opacity=".9" />),
      ...[0, 1, 2, 3, 4].map(i => <Person key={'pl' + i} x={200 + i * 100} y={380 + (i % 2) * 40} s={1.1} c={i % 2 ? p.a : p.gold} />), <circle key="ball" cx="430" cy="400" r="7" fill="#F8F5EF" />)
  } else if (kind === 'cafeteria') {
    out.push(<rect key="w" width="800" height="500" fill={night ? '#34222A' : '#EADFCD'} />, <rect key="fl" y="360" width="800" height="140" fill={p.ground} />, <rect key="ctr" x="40" y="250" width="720" height="40" fill={p.b} />, <rect key="ctr2" x="40" y="290" width="720" height="70" fill={p.a} />,
      ...Array.from({ length: 6 }, (_, i) => <g key={'pd' + i}><path d={`M${90 + i * 120} 0 V70`} stroke={p.far} strokeWidth="3" /><path d={`M${64 + i * 120} 110 q26 -50 52 0 z`} fill={p.gold} /></g>),
      ...[110, 330, 550].map((x, i) => <g key={'tb' + i}><ellipse cx={x + 60} cy="420" rx="70" ry="18" fill={p.trim} /><rect x={x + 54} y="420" width="12" height="50" fill={p.b} /><Person x={x + 10} y={425} c={p.gold} /><Person x={x + 110} y={425} c={p.a} /></g>),
      ...Array.from({ length: 6 }, (_, i) => <circle key={'pl' + i} cx={70 + i * 120} cy="240" r="9" fill={p.tree} />))
  } else if (kind === 'graduation') {
    out.push(<path key="arch" d="M120 430 V220 q280 -230 560 0 V430 Z" fill={p.b} />, <path key="ai" d="M180 430 V240 q220 -170 440 0 V430 Z" fill={p.sky[1]} />, ground,
      ...Array.from({ length: 9 }, (_, i) => <Person key={'g' + i} x={150 + i * 62} y={470} s={1.15} c={i % 2 ? p.a : p.b} />),
      ...Array.from({ length: 8 }, (_, i) => <g key={'cap' + i} transform={`translate(${130 + r() * 540} ${70 + r() * 150}) rotate(${r() * 60 - 30})`}><path d="M-18 0 L0 -8 L18 0 L0 8 Z" fill={p.a} /><rect x="-8" y="6" width="16" height="7" fill={p.b} /><path d="M18 0 v14" stroke={p.gold} strokeWidth="2" /></g>))
  } else {
    out.push(<rect key="st" x="150" y="250" width="500" height="180" fill={p.b} />, <rect key="stt" x="130" y="238" width="540" height="16" fill={p.gold} />, <path key="cur" d="M170 254 q30 90 0 176 M630 254 q-30 90 0 176" stroke={p.a} strokeWidth="26" fill="none" />,
      ...Array.from({ length: 30 }, (_, i) => <path key={'f' + i} d={`M${i * 28} ${60 + Math.sin(i / 2) * 14} L${i * 28 + 14} ${90 + Math.sin(i / 2) * 14} L${i * 28 + 28} ${60 + Math.sin((i + 1) / 2) * 14} Z`} fill={[p.gold, p.a, p.trim, p.b][i % 4]} />),
      ...Array.from({ length: 12 }, (_, i) => <circle key={'bl' + i} cx={30 + i * 66} cy={150 + (i % 3) * 18} r="7" fill="#F2D79A" opacity=".95" />),
      <rect key="gr" y="450" width="800" height="50" fill={p.ground} />, ...Array.from({ length: 18 }, (_, i) => <Person key={'c' + i} x={40 + i * 42 + r() * 12} y={470 - (i % 3) * 18} s={0.95 + (i % 3) * 0.1} c={[p.a, p.gold, p.trim, p.b][i % 4]} h={['#2A1F22', '#4A3326', '#1E1618'][i % 3]} />))
  }
  return <svg role="img" aria-label={label || kind} viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className={className}><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={p.sky[0]} /><stop offset="1" stopColor={p.sky[1]} /></linearGradient></defs><rect width="800" height="500" fill={`url(#${id})`} />{night && Array.from({ length: 24 }, (_, i) => <circle key={'st' + i} cx={r() * 800} cy={r() * 200} r={r() * 1.6 + 0.4} fill="#F8F5EF" opacity=".7" />)}{!night && ['campus', 'academic', 'hostel', 'student-life', 'graduation'].includes(kind) && <circle cx={620 + r() * 120} cy={90 + r() * 40} r="34" fill="#F8F1DF" opacity=".85" />}{out}</svg>
}
const SKIN = ['#E0B592', '#C98F6B', '#A8704F', '#F0CDB0', '#8A5A3E'], HAIR = ['#1E1618', '#2F2018', '#4A3326', '#6B4A32', '#15100F'], TOP = ['#641E32', '#451522', '#B99A62', '#3B3432', '#7C2A41', '#A99A8C']
export function Portrait({ name, className = '' }: { name: string; className?: string }) {
  const h = hash(name); const sk = SKIN[h % 5], hr = HAIR[(h >>> 3) % 5], tp = TOP[(h >>> 6) % 6], style = (h >>> 9) % 3; const gid = 'p' + h
  return <svg role="img" aria-label={`Portrait of ${name} (illustration)`} viewBox="0 0 100 100" className={className}><defs><linearGradient id={gid} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#EADFCD" /><stop offset="1" stopColor="#CBB89D" /></linearGradient></defs><rect width="100" height="100" fill={`url(#${gid})`} />
    {style === 1 && <path d="M28 52 q-4 34 6 44 h32 q10 -10 6 -44 z" fill={hr} />}<path d="M14 100 q2 -28 36 -28 q34 0 36 28 z" fill={tp} /><rect x="43" y="58" width="14" height="16" rx="5" fill={sk} /><ellipse cx="50" cy="44" rx="17" ry="20" fill={sk} />
    {style === 0 && <path d="M32 42 q0 -24 18 -24 q18 0 18 24 q-6 -12 -18 -12 q-12 0 -18 12 z" fill={hr} />}{style === 1 && <path d="M31 46 q-2 -28 19 -28 q21 0 19 28 q-6 -16 -19 -16 q-13 0 -19 16 z" fill={hr} />}{style === 2 && <><path d="M32 42 q2 -22 18 -22 q16 0 18 22 q-8 -10 -18 -10 q-10 0 -18 10 z" fill={hr} /><circle cx="50" cy="16" r="8" fill={hr} /></>}
    <circle cx="43" cy="46" r="1.6" fill="#2A1F22" /><circle cx="57" cy="46" r="1.6" fill="#2A1F22" /><path d="M44 54 q6 5 12 0" stroke="#7A3A3A" strokeWidth="1.6" fill="none" strokeLinecap="round" /></svg>
}
