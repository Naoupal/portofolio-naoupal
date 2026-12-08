/**
 * Ilustrasi SVG pengganti foto.
 * Dipakai otomatis oleh <Img> ketika file foto di /public belum ada.
 * Kalau nanti kamu menaruh foto asli dengan nama file yang sama, foto asli yang tampil.
 */
import { ReactNode, useId } from 'react';

const B = '#1b44d0'; // royal
const B2 = '#567dfa';
const B3 = '#dce6ff';
const Y = '#fdb813'; // sun
const Y2 = '#ffe699';
const W = '#ffffff';
const INK = '#0b1437';

type Tone = 'blue' | 'yellow' | 'white';

function Frame({ tone, children }: { tone: Tone; children: ReactNode }) {
  const id = useId().replace(/:/g, '');
  const bg = tone === 'blue' ? B : tone === 'yellow' ? Y : '#f3f6ff';
  const dot = tone === 'blue' ? 'rgba(255,255,255,0.16)' : 'rgba(27,68,208,0.14)';
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" overflow="visible" className="h-full w-full" aria-hidden>
      <defs>
        <pattern id={`d${id}`} width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="5" cy="5" r="1.3" fill={dot} />
        </pattern>
      </defs>
      {/* background dibuat lebih besar dari viewBox supaya kotak berbentuk apa pun tetap terisi */}
      <rect x="-600" y="-600" width="1600" height="1500" fill={bg} />
      <rect x="-600" y="-600" width="1600" height="1500" fill={`url(#d${id})`} />
      <circle cx="330" cy="60" r="90" fill={tone === 'yellow' ? W : Y} opacity={tone === 'white' ? 0.35 : 0.18} />
      <circle cx="50" cy="270" r="70" fill={tone === 'blue' ? B2 : B3} opacity="0.5" />
      {children}
    </svg>
  );
}

function Star({ x, y, s = 1, fill = Y, cls = 'twinkle' }: { x: number; y: number; s?: number; fill?: string; cls?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path
        className={cls}
        d="M0 -14 C2 -4 4 -2 14 0 C4 2 2 4 0 14 C-2 4 -4 2 -14 0 C-4 -2 -2 -4 0 -14Z"
        fill={fill}
      />
    </g>
  );
}

function Card({ x, y, w, h, r = 14, fill = W, children, cls = '' }: { x: number; y: number; w: number; h: number; r?: number; fill?: string; children?: ReactNode; cls?: string }) {
  return (
    <g className={cls}>
      <rect x={x + 5} y={y + 7} width={w} height={h} rx={r} fill={INK} opacity="0.12" />
      <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} />
      {children}
    </g>
  );
}

function Lines({ x, y, widths, color = B3, gap = 12, h = 6 }: { x: number; y: number; widths: number[]; color?: string; gap?: number; h?: number }) {
  return (
    <>
      {widths.map((w, i) => (
        <rect key={i} x={x} y={y + i * gap} width={w} height={h} rx={h / 2} fill={color} />
      ))}
    </>
  );
}

function Bars({ x, y, values, w = 16, gap = 8, max = 80, colors = [B, B2, Y] }: { x: number; y: number; values: number[]; w?: number; gap?: number; max?: number; colors?: string[] }) {
  return (
    <>
      {values.map((v, i) => (
        <rect key={i} className="grow-y" style={{ animationDelay: `${i * 0.12}s` }} x={x + i * (w + gap)} y={y - (v / 100) * max} width={w} height={(v / 100) * max} rx="4" fill={colors[i % colors.length]} />
      ))}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Scenes                                                               */
/* ------------------------------------------------------------------ */
const scenes: Record<string, () => ReactNode> = {
  'amikom-it-support': () => (
    <Frame tone="blue">
      {/* monitor */}
      <Card x={70} y={70} w={180} h={120} fill={W}>
        <rect x="82" y="82" width="156" height="90" rx="8" fill={B3} />
        <Lines x={94} y={96} widths={[70, 110, 90]} color={B} gap={14} />
        <rect x="94" y="140" width="60" height="18" rx="9" fill={Y} />
        <text x="124" y="153" textAnchor="middle" fontSize="10" fontWeight="700" fill={INK} fontFamily="Lexend, sans-serif">OK ✓</text>
      </Card>
      <rect x="145" y="190" width="30" height="22" fill={W} opacity="0.9" />
      <rect x="120" y="210" width="80" height="10" rx="5" fill={W} />
      {/* gear */}
      <g transform="translate(290 170)">
        <g className="spin-slow" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
          {Array.from({ length: 8 }).map((_, i) => (
            <rect key={i} x="-7" y="-46" width="14" height="18" rx="3" fill={Y} transform={`rotate(${i * 45})`} />
          ))}
          <circle r="34" fill={Y} />
          <circle r="14" fill={B} />
        </g>
      </g>
      {/* server rack */}
      <Card x={270} y={60} w={70} h={56} r={8} fill={INK} cls="bob">
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x="278" y={68 + i * 15} width="54" height="10" rx="3" fill="#1e2a5a" />
            <circle cx="324" cy={73 + i * 15} r="2.5" fill={i === 1 ? Y : '#4ade80'} className="blink" />
          </g>
        ))}
      </Card>
      <Star x={60} y={50} />
      <Star x={360} y={250} s={0.8} fill={W} />
    </Frame>
  ),

  'asah-dicoding': () => (
    <Frame tone="white">
      {/* laptop */}
      <Card x={80} y={60} w={220} h={140} fill={INK}>
        <rect x="92" y="72" width="196" height="116" rx="6" fill={W} />
        <rect x="92" y="72" width="196" height="16" rx="6" fill={B} />
        <circle cx="102" cy="80" r="3" fill={Y} />
        <circle cx="112" cy="80" r="3" fill={W} />
        <text x="102" y="104" fontSize="9" fontFamily="JetBrains Mono, monospace" fill={B}>In [1]: df.describe()</text>
        <Bars x={104} y={176} values={[45, 70, 55, 90, 65, 80]} w={18} gap={10} max={60} />
        <polyline className="draw" points="104,150 132,132 160,140 188,112 216,122 244,98" fill="none" stroke={Y} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </Card>
      <path d="M60 205 H320 L305 222 H75Z" fill={B} />
      {/* cap */}
      <g transform="translate(320 80)">
        <g className="bob">
          <path d="M-40 0 L0 -18 L40 0 L0 18Z" fill={B} />
          <path d="M-22 9 V26 C-10 36 10 36 22 26 V9 L0 18Z" fill={INK} />
          <line x1="34" y1="3" x2="34" y2="30" stroke={Y} strokeWidth="3" />
          <circle cx="34" cy="32" r="5" fill={Y} />
        </g>
      </g>
      <Card x={30} y={110} w={64} h={36} r={18} fill={Y} cls="bob-slow">
        <text x="62" y="133" textAnchor="middle" fontSize="13" fontWeight="700" fill={INK} fontFamily="Lexend, sans-serif">EDA</text>
      </Card>
      <Star x={360} y={240} fill={B} />
      <Star x={50} y={60} s={0.7} />
    </Frame>
  ),

  upfriend: () => (
    <Frame tone="yellow">
      {/* phone */}
      <Card x={140} y={30} w={120} h={240} r={22} fill={INK}>
        <rect x="150" y="44" width="100" height="212" rx="14" fill={W} />
        <circle cx="166" cy="62" r="8" fill={B} />
        <rect x="180" y="57" width="50" height="6" rx="3" fill={B3} />
        <rect x="158" y="78" width="84" height="84" rx="10" fill={B} />
        <circle cx="200" cy="120" r="24" fill={Y} />
        <path d="M188 136 L200 112 L214 136Z" fill={W} />
        <Lines x={158} y={174} widths={[84, 60, 70]} gap={11} />
        <rect x="158" y="214" width="84" height="26" rx="13" fill={Y} />
      </Card>
      {/* bubbles */}
      <g className="bob">
        <Card x={36} y={70} w={90} h={44} r={22} fill={W}>
          <path d="M62 84 c-6 -8 -18 -2 -12 8 l12 10 l12 -10 c6 -10 -6 -16 -12 -8z" fill="#ef4444" />
          <text x="96" y="98" textAnchor="middle" fontSize="13" fontWeight="700" fill={INK} fontFamily="Lexend, sans-serif">+2.4k</text>
        </Card>
      </g>
      <g className="bob-slow">
        <Card x={278} y={150} w={96} h={72} r={14} fill={W}>
          <polyline className="draw" points="290,205 310,190 326,196 346,172 362,164" fill="none" stroke={B} strokeWidth="4" strokeLinecap="round" />
          <text x="290" y="172" fontSize="10" fontWeight="700" fill={B} fontFamily="Lexend, sans-serif">Reach ↑</text>
        </Card>
      </g>
      <Star x={330} y={70} fill={B} />
      <Star x={70} y={230} s={0.8} fill={W} />
    </Frame>
  ),

  macro: () => (
    <Frame tone="blue">
      {/* reels grid */}
      {[0, 1, 2].map((i) => (
        <Card key={i} x={60 + i * 95} y={70 + (i % 2) * 20} w={80} h={140} r={14} fill={i === 1 ? Y : W} cls={i === 1 ? 'bob' : ''}>
          <circle cx={100 + i * 95} cy={140 + (i % 2) * 20} r="20" fill={i === 1 ? B : B3} />
          <path d={`M${94 + i * 95} ${130 + (i % 2) * 20} L${110 + i * 95} ${140 + (i % 2) * 20} L${94 + i * 95} ${150 + (i % 2) * 20}Z`} fill={i === 1 ? Y : B} />
          <rect x={70 + i * 95} y={190 + (i % 2) * 20} width="40" height="6" rx="3" fill={i === 1 ? B : B3} />
        </Card>
      ))}
      {/* music note */}
      <g transform="translate(340 60)">
        <g className="bob-slow">
          <path d="M0 0 V34" stroke={Y} strokeWidth="5" />
          <path d="M0 0 L22 -6 V26" stroke={Y} strokeWidth="5" fill="none" />
          <circle cx="-6" cy="36" r="8" fill={Y} />
          <circle cx="16" cy="28" r="8" fill={Y} />
        </g>
      </g>
      <Star x={40} y={50} fill={W} />
      <Star x={370} y={250} />
    </Frame>
  ),

  codelix: () => (
    <Frame tone="white">
      {/* artboard */}
      <Card x={60} y={50} w={200} h={150} fill={W}>
        <rect x="60" y="50" width="200" height="22" rx="14" fill={INK} />
        <circle cx="76" cy="61" r="4" fill="#ef4444" />
        <circle cx="90" cy="61" r="4" fill={Y} />
        <circle cx="104" cy="61" r="4" fill="#4ade80" />
        <path className="draw" d="M90 170 C110 90 170 90 230 150" fill="none" stroke={B} strokeWidth="5" strokeLinecap="round" />
        <rect x="84" y="164" width="12" height="12" fill={W} stroke={B} strokeWidth="2" />
        <rect x="224" y="144" width="12" height="12" fill={W} stroke={B} strokeWidth="2" />
        <line x1="90" y1="170" x2="130" y2="96" stroke={Y} strokeWidth="2" />
        <circle cx="130" cy="96" r="5" fill={Y} />
      </Card>
      {/* swatches */}
      <g className="bob">
        {[B, Y, INK, B2].map((c, i) => (
          <circle key={c} cx={300 + (i % 2) * 36} cy={80 + Math.floor(i / 2) * 36} r="15" fill={c} stroke={W} strokeWidth="4" />
        ))}
      </g>
      {/* timeline */}
      <Card x={110} y={220} w={260} h={50} r={12} fill={INK}>
        <rect x="122" y="232" width="80" height="10" rx="3" fill={B2} />
        <rect x="206" y="232" width="120" height="10" rx="3" fill={Y} />
        <rect x="122" y="248" width="150" height="10" rx="3" fill={B} />
        <rect className="scan-x" x="180" y="226" width="3" height="38" fill="#ef4444" />
      </Card>
      <Star x={340} y={180} fill={B} />
      <Star x={36} y={240} />
    </Frame>
  ),

  'hoax-1': () => (
    <Frame tone="blue">
      {[
        { y: 40, label: 'TEXT', el: <Lines x={58} y={62} widths={[60, 44, 52]} color={B} gap={9} h={5} /> },
        { y: 115, label: 'IMAGE', el: <><rect x="58" y="136" width="56" height="30" rx="4" fill={B3} /><path d="M60 164 L78 146 L92 158 L102 150 L112 164Z" fill={B} /></> },
        { y: 190, label: 'AUDIO', el: <path d="M58 226 l6 -10 l6 18 l6 -24 l6 30 l6 -20 l6 12 l6 -8 l6 4" fill="none" stroke={B} strokeWidth="3" strokeLinecap="round" /> },
      ].map((m) => (
        <Card key={m.label} x={45} y={m.y} w={100} h={62} r={12} fill={W}>
          <text x="58" y={m.y + 15} fontSize="8" fontWeight="700" fill={Y} fontFamily="JetBrains Mono, monospace" style={{ fill: '#e39e00' }}>{m.label}</text>
          {m.el}
        </Card>
      ))}
      {/* links */}
      {[71, 146, 221].map((y, i) => (
        <path key={y} className="dash" d={`M150 ${y} C200 ${y} 190 150 236 150`} fill="none" stroke={Y} strokeWidth="3" strokeDasharray="6 6" style={{ animationDelay: `${i * 0.2}s` }} />
      ))}
      {/* fusion */}
      <circle cx="260" cy="150" r="30" fill={Y} className="pulse" style={{ transformBox: 'fill-box', transformOrigin: 'center' }} />
      <text x="260" y="154" textAnchor="middle" fontSize="10" fontWeight="800" fill={INK} fontFamily="Lexend, sans-serif">FUSION</text>
      <path d="M292 150 H312" stroke={W} strokeWidth="3" />
      <Card x={312} y={110} w={74} h={80} r={14} fill={W}>
        <text x="349" y="140" textAnchor="middle" fontSize="11" fontWeight="800" fill="#ef4444" fontFamily="Lexend, sans-serif">HOAX</text>
        <text x="349" y="166" textAnchor="middle" fontSize="15" fontWeight="800" fill={B} fontFamily="Lexend, sans-serif">95.7%</text>
        <text x="349" y="180" textAnchor="middle" fontSize="7" fill={INK} opacity="0.6" fontFamily="Lexend, sans-serif">accuracy</text>
      </Card>
    </Frame>
  ),
  'hoax-2': () => (
    <Frame tone="white">
      <text x="200" y="44" textAnchor="middle" fontSize="14" fontWeight="700" fill={INK} fontFamily="Lexend, sans-serif">Confusion Matrix</text>
      {[
        [96, 4],
        [5, 95],
      ].map((row, r) =>
        row.map((v, c) => (
          <g key={`${r}${c}`} className="pop" style={{ animationDelay: `${(r * 2 + c) * 0.15}s`, transformBox: 'fill-box', transformOrigin: 'center' }}>
            <rect x={130 + c * 72} y={60 + r * 72} width="66" height="66" rx="10" fill={r === c ? B : B3} />
            <text x={163 + c * 72} y={99 + r * 72} textAnchor="middle" fontSize="18" fontWeight="800" fill={r === c ? Y : B} fontFamily="Lexend, sans-serif">{v}%</text>
          </g>
        )),
      )}
      <text x="120" y="96" textAnchor="end" fontSize="9" fill={INK} opacity="0.6" fontFamily="JetBrains Mono, monospace">FAKE</text>
      <text x="120" y="168" textAnchor="end" fontSize="9" fill={INK} opacity="0.6" fontFamily="JetBrains Mono, monospace">REAL</text>
      <Card x={300} y={190} w={80} h={56} r={12} fill={Y} cls="bob">
        <text x="340" y="214" textAnchor="middle" fontSize="9" fill={INK} fontFamily="JetBrains Mono, monospace">F1-score</text>
        <text x="340" y="234" textAnchor="middle" fontSize="16" fontWeight="800" fill={B} fontFamily="Lexend, sans-serif">0.96</text>
      </Card>
      <Star x={60} y={240} fill={B} />
    </Frame>
  ),
  'hoax-3': () => (
    <Frame tone="yellow">
      <Card x={90} y={40} w={200} h={220} r={10} fill={W}>
        <rect x="106" y="56" width="168" height="18" rx="4" fill={INK} />
        <rect x="106" y="84" width="80" height="60" rx="6" fill={B3} />
        <Lines x={196} y={86} widths={[78, 60, 70, 50]} gap={14} />
        <Lines x={106} y={156} widths={[168, 150, 160, 120, 140]} gap={14} />
      </Card>
      <g className="stamp" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
        <g transform="rotate(-14 250 170)">
          <rect x="190" y="145" width="130" height="50" rx="8" fill="none" stroke="#ef4444" strokeWidth="5" />
          <text x="255" y="180" textAnchor="middle" fontSize="26" fontWeight="900" fill="#ef4444" fontFamily="Lexend, sans-serif">HOAX</text>
        </g>
      </g>
      {/* magnifier */}
      <g transform="translate(70 200)">
        <g className="bob">
          <circle r="28" fill="none" stroke={B} strokeWidth="8" />
          <circle r="22" fill={W} opacity="0.5" />
          <path d="M20 20 L44 44" stroke={B} strokeWidth="10" strokeLinecap="round" />
        </g>
      </g>
      <Star x={340} y={60} fill={B} />
    </Frame>
  ),

  'spoofing-1': () => (
    <Frame tone="blue">
      <g transform="translate(200 150)">
        <circle r="78" fill={W} opacity="0.12" />
        {/* face */}
        <ellipse rx="48" ry="60" fill={Y} />
        <path d="M-48 -10 C-50 -70 50 -70 48 -10 C40 -40 -40 -40 -48 -10Z" fill={INK} />
        <circle cx="-18" cy="0" r="5" fill={INK} />
        <circle cx="18" cy="0" r="5" fill={INK} />
        <path d="M-14 26 Q0 36 14 26" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        {/* corners */}
        {[
          [-80, -90, 1, 1],
          [80, -90, -1, 1],
          [-80, 90, 1, -1],
          [80, 90, -1, -1],
        ].map(([x, y, sx, sy], i) => (
          <path key={i} d={`M${x} ${y + sy * 24} V${y} H${x + sx * 24}`} fill="none" stroke={W} strokeWidth="5" strokeLinecap="round" />
        ))}
        <rect className="scan-y" x="-80" y="-90" width="160" height="4" rx="2" fill="#4ade80" opacity="0.9" />
      </g>
      <Card x={300} y={210} w={86} h={44} r={22} fill={W}>
        <circle cx="320" cy="232" r="8" fill="#4ade80" />
        <text x="352" y="236" textAnchor="middle" fontSize="11" fontWeight="800" fill={INK} fontFamily="Lexend, sans-serif">LIVE</text>
      </Card>
      <Card x={20} y={40} w={92} h={40} r={20} fill={Y}>
        <text x="66" y="64" textAnchor="middle" fontSize="10" fontWeight="700" fill={INK} fontFamily="JetBrains Mono, monospace">MTCNN</text>
      </Card>
    </Frame>
  ),
  'spoofing-2': () => (
    <Frame tone="white">
      {[
        { label: 'PRINT', ok: false, draw: <rect x="-22" y="-28" width="44" height="56" rx="3" fill={B3} stroke={B} strokeWidth="3" /> },
        { label: 'SCREEN', ok: false, draw: <><rect x="-30" y="-24" width="60" height="42" rx="4" fill={INK} /><rect x="-24" y="-18" width="48" height="30" fill={B2} /></> },
        { label: '3D MASK', ok: false, draw: <ellipse rx="24" ry="30" fill={Y2} stroke={Y} strokeWidth="3" /> },
        { label: 'REAL', ok: true, draw: <><ellipse rx="22" ry="28" fill={Y} /><circle cx="-8" r="3" fill={INK} /><circle cx="8" r="3" fill={INK} /></> },
      ].map((a, i) => (
        <g key={a.label} className="pop" style={{ animationDelay: `${i * 0.15}s`, transformBox: 'fill-box', transformOrigin: 'center' }}>
          <Card x={28 + i * 90} y={80} w={78} h={130} r={14} fill={a.ok ? B : W}>
            <g transform={`translate(${67 + i * 90} 130)`}>{a.draw}</g>
            <text x={67 + i * 90} y={186} textAnchor="middle" fontSize="9" fontWeight="700" fill={a.ok ? W : INK} fontFamily="JetBrains Mono, monospace">{a.label}</text>
            <circle cx={67 + i * 90} cy={78} r="13" fill={a.ok ? '#4ade80' : '#ef4444'} stroke={W} strokeWidth="3" />
            <text x={67 + i * 90} y={83} textAnchor="middle" fontSize="13" fontWeight="900" fill={W} fontFamily="Lexend, sans-serif">{a.ok ? '✓' : '✕'}</text>
          </Card>
        </g>
      ))}
      <text x="200" y="250" textAnchor="middle" fontSize="11" fontWeight="600" fill={B} fontFamily="Lexend, sans-serif">Multi-Zoom TTA · 5-Fold CV</text>
    </Frame>
  ),

  'granite-1': () => (
    <Frame tone="yellow">
      {/* docs stack */}
      {[0, 1, 2, 3].map((i) => (
        <Card key={i} x={40 + i * 8} y={60 + i * 10} w={90} h={115} r={8} fill={W}>
          <Lines x={52 + i * 8} y={78 + i * 10} widths={[60, 50, 66, 40, 56]} gap={13} />
        </Card>
      ))}
      <text x="100" y="240" textAnchor="middle" fontSize="18" fontWeight="800" fill={B} fontFamily="Lexend, sans-serif">3M+ rows</text>
      {/* funnel */}
      <path d="M170 90 H250 L222 140 V180 L198 192 V140Z" fill={B} />
      {[0, 1, 2].map((i) => (
        <circle key={i} className="drop" cx={196 + i * 12} cy={70} r="5" fill={W} style={{ animationDelay: `${i * 0.4}s` }} />
      ))}
      {/* summary */}
      <Card x={270} y={90} w={110} h={120} r={14} fill={INK} cls="bob">
        <rect x="282" y="102" width="56" height="16" rx="8" fill={Y} />
        <text x="310" y="114" textAnchor="middle" fontSize="8" fontWeight="800" fill={INK} fontFamily="Lexend, sans-serif">SUMMARY</text>
        <Lines x={282} y={130} widths={[86, 70, 80, 54]} color={B2} gap={14} />
      </Card>
      <Star x={360} y={50} fill={B} />
    </Frame>
  ),
  'granite-2': () => (
    <Frame tone="white">
      <text x="40" y="48" fontSize="13" fontWeight="700" fill={INK} fontFamily="Lexend, sans-serif">Top complaint drivers</text>
      {[
        ['Hidden fees', 92],
        ['Interest rate', 78],
        ['Card billing', 60],
        ['Fraud report', 44],
        ['Customer service', 32],
      ].map(([label, v], i) => (
        <g key={label as string}>
          <text x="40" y={84 + i * 40} fontSize="10" fill={INK} opacity="0.7" fontFamily="Lexend, sans-serif">{label}</text>
          <rect x="40" y={90 + i * 40} width="320" height="14" rx="7" fill={B3} />
          <rect className="grow-x" style={{ animationDelay: `${i * 0.12}s` }} x="40" y={90 + i * 40} width={(320 * (v as number)) / 100} height="14" rx="7" fill={i === 0 ? Y : B} />
        </g>
      ))}
    </Frame>
  ),

  'sabana-1': () => (
    <Frame tone="blue">
      {/* repo cards: data → ai → web */}
      {[
        { x: 24, label: 'sabana-data', color: '#e39e00', icon: <Bars x={46} y={150} values={[50, 80, 60, 95]} w={12} gap={6} max={40} /> },
        {
          x: 146,
          label: 'sabana-ai',
          color: B,
          icon: (
            <g>
              {[
                [176, 118],
                [176, 146],
                [206, 104],
                [206, 132],
                [206, 160],
                [236, 132],
              ].map(([cx, cy], i) => (
                <circle key={i} cx={cx} cy={cy} r="6" fill={i === 5 ? Y : B} />
              ))}
              <path d="M176 118 L206 104 M176 118 L206 132 M176 146 L206 132 M176 146 L206 160 M206 104 L236 132 M206 132 L236 132 M206 160 L236 132" stroke={B2} strokeWidth="2" />
            </g>
          ),
        },
        {
          x: 268,
          label: 'sabana-web',
          color: B,
          icon: (
            <g>
              <rect x="284" y="100" width="76" height="56" rx="6" fill={B3} />
              <rect x="284" y="100" width="76" height="10" rx="5" fill={B} />
              <rect x="292" y="118" width="30" height="30" rx="4" fill={Y} />
              <Lines x={328} y={120} widths={[24, 18, 22]} color={B} gap={9} h={5} />
            </g>
          ),
        },
      ].map((r, i) => (
        <g key={r.label} className="pop" style={{ animationDelay: `${i * 0.15}s`, transformBox: 'fill-box', transformOrigin: 'center' }}>
          <Card x={r.x} y={70} w={108} h={110} r={14} fill={W}>
            {r.icon}
            <text x={r.x + 54} y={170} textAnchor="middle" fontSize="9" fontWeight="700" fill={r.color} fontFamily="JetBrains Mono, monospace">{r.label}</text>
          </Card>
        </g>
      ))}
      {[132, 254].map((x) => (
        <path key={x} className="dash" d={`M${x} 125 H${x + 14}`} stroke={Y} strokeWidth="4" strokeDasharray="5 4" />
      ))}
      {/* docs */}
      <Card x={146} y={198} w={108} h={30} r={15} fill={Y}>
        <text x="200" y="217" textAnchor="middle" fontSize="9" fontWeight="700" fill={INK} fontFamily="JetBrains Mono, monospace">sabana-docs</text>
      </Card>
      {/* team */}
      <g className="bob-slow">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i}>
            <circle cx={140 + i * 24} cy={262} r="14" fill={i % 2 ? Y : W} stroke={B} strokeWidth="3" />
            <circle cx={140 + i * 24} cy={258} r="4.5" fill={INK} />
            <path d={`M${132 + i * 24} 271 a8 7 0 0 1 16 0`} fill={INK} />
          </g>
        ))}
      </g>
      <text x="200" y="44" textAnchor="middle" fontSize="13" fontWeight="800" fill={W} fontFamily="Lexend, sans-serif">SABANA ADVENTURE</text>
      <Star x={370} y={40} />
      <Star x={30} y={250} s={0.7} fill={W} />
    </Frame>
  ),

  'air-1': () => (
    <Frame tone="blue">
      {/* sun / smog */}
      <circle cx="300" cy="80" r="34" fill={Y} className="pulse" style={{ transformBox: 'fill-box', transformOrigin: 'center' }} />
      <g className="drift" opacity="0.9">
        <ellipse cx="120" cy="80" rx="50" ry="20" fill={W} />
        <ellipse cx="150" cy="70" rx="36" ry="22" fill={W} />
        <ellipse cx="96" cy="72" rx="26" ry="16" fill={W} />
      </g>
      {/* skyline */}
      {[
        [20, 150, 40],
        [64, 120, 36],
        [104, 170, 44],
        [152, 100, 30],
        [186, 140, 50],
        [240, 115, 34],
        [278, 160, 46],
        [328, 130, 52],
      ].map(([x, top, w], i) => (
        <g key={i}>
          <rect x={x} y={top} width={w} height={300 - top} fill={i % 2 ? INK : '#142f87'} />
          {Array.from({ length: Math.floor((300 - top) / 22) }).map((_, k) => (
            <rect key={k} x={x + 8} y={top + 10 + k * 22} width={w - 16} height="6" rx="2" fill={k % 3 === 0 ? Y : B2} opacity="0.7" />
          ))}
        </g>
      ))}
      {/* forecast line */}
      <polyline className="draw" points="20,200 70,180 120,195 170,160 220,170 270,140 320,150 380,120" fill="none" stroke={Y} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <Card x={30} y={140} w={86} h={44} r={12} fill={W} cls="bob">
        <text x="73" y="158" textAnchor="middle" fontSize="8" fill={INK} opacity="0.6" fontFamily="JetBrains Mono, monospace">ISPU</text>
        <text x="73" y="176" textAnchor="middle" fontSize="15" fontWeight="800" fill={B} fontFamily="Lexend, sans-serif">72 ↓</text>
      </Card>
    </Frame>
  ),
};

/** Logo sekolah: badge inisial */
function LogoBadge({ text, tone }: { text: string; tone: Tone }) {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden>
      <rect width="100" height="100" rx="22" fill={tone === 'blue' ? B : Y} />
      <circle cx="78" cy="22" r="10" fill={tone === 'blue' ? Y : B} />
      <text x="50" y="62" textAnchor="middle" fontSize="30" fontWeight="800" fill={tone === 'blue' ? W : B} fontFamily="Lexend, sans-serif">
        {text}
      </text>
    </svg>
  );
}

const logos: Record<string, () => ReactNode> = {
  amikom: () => <LogoBadge text="AY" tone="blue" />,
  smk: () => <LogoBadge text="SM" tone="yellow" />,
};

/** Cari ilustrasi berdasarkan nama file. Mengembalikan null kalau tidak ada. */
export function getIllustration(src: string): ReactNode | null {
  const name = src.split('/').pop()?.replace(/\.[a-z0-9]+$/i, '') ?? '';
  if (src.includes('/logos/') && logos[name]) return logos[name]();
  if (scenes[name]) return scenes[name]();
  return null;
}
