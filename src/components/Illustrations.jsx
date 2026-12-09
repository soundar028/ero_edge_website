import { useId } from 'react';

// Spot illustrations for every service feature. Hand-built SVG in the brand palette
// (navy ink, signal blue, mint, soft blue), so they stay sharp at any size and weigh almost nothing.
// Colours come from CSS classes in styles.css (.il …).

const Frame = ({ children }) => {
  const id = useId();
  return (
    <svg className="il" viewBox="0 0 200 140" aria-hidden="true" focusable="false">
      <clipPath id={id}><rect x="0" y="0" width="200" height="140" rx="14" /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect className="il-bg" x="0" y="0" width="200" height="140" />
        {children}
      </g>
    </svg>
  );
};

const Window = ({ x, y, w, h }) => (
  <g>
    <rect className="il-card" x={x} y={y} width={w} height={h} rx="6" />
    <path className="il-line" d={`M${x} ${y + 12}H${x + w}`} />
    <circle className="il-dot" cx={x + 7} cy={y + 6} r="2" />
    <circle className="il-dot" cx={x + 14} cy={y + 6} r="2" />
  </g>
);

const Phone = ({ x, y, w = 40, h = 74 }) => (
  <g>
    <rect className="il-card" x={x} y={y} width={w} height={h} rx="8" />
    <rect className="il-ink" x={x + w / 2 - 7} y={y + 4} width="14" height="3" rx="1.5" />
  </g>
);

const Shield = ({ x = 100, y = 26 }) => (
  <g transform={`translate(${x - 30} ${y})`}>
    <path className="il-blue" d="M30 0 58 10v24c0 22-12 38-28 46C14 72 2 56 2 34V10Z" />
    <path className="il-ink-s" d="M30 0 58 10v24c0 22-12 38-28 46C14 72 2 56 2 34V10Z" />
    <rect className="il-mint" x="19" y="34" width="22" height="18" rx="3" />
    <path className="il-ink-s" d="M23 34v-6a7 7 0 0 1 14 0v6" />
  </g>
);

const Bars = ({ x = 46, base = 112, heights = [22, 34, 48, 66], accent = 3 }) => (
  <g>
    {heights.map((h, i) => (
      <rect key={i} className={i === accent ? 'il-mint' : 'il-blue'} x={x + i * 28} y={base - h} width="18" height={h} rx="3" />
    ))}
    <path className="il-line" d={`M${x - 8} ${base}H${x + heights.length * 28}`} />
  </g>
);

const Check = ({ cx, cy, r = 9 }) => (
  <g>
    <circle className="il-mint" cx={cx} cy={cy} r={r} />
    <path className="il-ink-s" d={`M${cx - 4} ${cy}l3 3 6-6`} />
  </g>
);

const art = {
  // ---------- Home: "Sound familiar?" after-states ----------
  'after-orders': (
    <>
      <Window x={22} y={20} w={156} h={100} />
      {[['ORD-1042', 'Dispatched', 'il-mint'], ['ORD-1043', 'Packing', 'il-blue'], ['ORD-1044', 'New', 'il-soft']].map(([id, st, c], i) => (
        <g key={id}>
          <rect className="il-card" x="30" y={40 + i * 24} width="140" height="18" rx="4" />
          <text className="il-field" x="36" y={52 + i * 24}>{id}</text>
          <rect className={c} x="116" y={43 + i * 24} width="48" height="12" rx="6" />
          <text className="il-tag" x="122" y={52 + i * 24}>{st}</text>
        </g>
      ))}
    </>
  ),
  'after-stock': (
    <>
      <Window x={18} y={26} w={110} h={86} />
      {[['Yarn', 78, 'il-mint'], ['W320', 34, 'il-pin'], ['Bags', 58, 'il-blue']].map(([l, w, c], i) => (
        <g key={l}>
          <text className="il-field" x="26" y={56 + i * 18}>{l}</text>
          <rect className="il-soft" x="56" y={48 + i * 18} width="62" height="9" rx="4.5" />
          <rect className={c} x="56" y={48 + i * 18} width={w * 0.62} height="9" rx="4.5" />
        </g>
      ))}
      <Phone x={142} y={34} w={40} h={74} />
      <rect className="il-pin" x="148" y="52" width="28" height="16" rx="4" />
      <text className="il-tag" x="151" y="63" style={{ fill: '#fff' }}>Low!</text>
      <path className="il-arrow" d="M130 70h10" />
    </>
  ),
  'after-reports': (
    <>
      <Window x={22} y={20} w={156} h={100} />
      <Bars x={40} base={108} heights={[22, 36, 30, 52, 44]} accent={3} />
      <circle className="il-mint" cx="160" cy="44" r="12" />
      <path className="il-ink-s" d="M154 44a6 6 0 1 1 2 4.5M154 49v-5h5" />
      <text className="il-tag" x="128" y="68">Live</text>
    </>
  ),
  'after-leads': (
    <>
      <rect className="il-card" x="22" y="22" width="84" height="96" rx="8" />
      {[0, 1, 2].map((i) => <rect key={i} className="il-soft" x="32" y={36 + i * 18} width="64" height="10" rx="3" />)}
      <rect className="il-blue" x="32" y="94" width="64" height="14" rx="7" />
      <path className="il-arrow" d="M110 70h18" />
      <path className="il-arrow-head" d="M124 64l7 6-7 6" />
      <Phone x={138} y={30} w={44} h={82} />
      <rect className="il-mint" x="143" y="48" width="34" height="28" rx="6" />
      <text className="il-tag" x="148" y="60">New</text>
      <text className="il-tag" x="148" y="70">lead</text>
    </>
  ),

  // ---------- How a project runs ----------
  'Talk to us': (
    <>
      <Phone x={30} y={28} w={50} h={92} />
      <circle className="il-mint" cx="55" cy="66" r="14" />
      <path className="il-ink-s" d="M49 62c0 6 6 12 12 12l2-3-3-3-2 1c-2-1-4-3-5-5l1-2-3-3Z" />
      <rect className="il-blue" x="92" y="30" width="80" height="26" rx="13" />
      <path className="il-white-s" d="M104 43h50" />
      <rect className="il-card" x="104" y="64" width="72" height="26" rx="13" />
      <path className="il-line" d="M116 77h44" />
      <rect className="il-mint" x="92" y="98" width="56" height="22" rx="11" />
      <text className="il-tag" x="104" y="112">Free call</text>
    </>
  ),
  'Plan and quote': (
    <>
      <path className="il-card" d="M36 18h70l14 14v92H36Z" />
      <text className="il-field" x="46" y="38">Quote</text>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect className="il-mint" x="46" y={50 + i * 16} width="9" height="9" rx="2" />
          <path className="il-line" d={`M62 ${55 + i * 16}h44`} />
        </g>
      ))}
      <path className="il-line" d="M46 102h64" />
      <text className="il-num-s" x="46" y="116">Total ₹ fixed</text>
      <rect className="il-card" x="128" y="44" width="52" height="56" rx="6" />
      <rect className="il-ink" x="128" y="44" width="52" height="14" rx="6" />
      <rect className="il-ink" x="128" y="52" width="52" height="6" />
      {[0, 1, 2].map((c) => [0, 1].map((r) => (
        <rect key={`${c}${r}`} className={c === 2 && r === 1 ? 'il-blue' : 'il-soft'} x={136 + c * 14} y={66 + r * 14} width="9" height="9" rx="2" />
      )))}
    </>
  ),
  'Build and review': (
    <>
      <Window x={24} y={22} w={120} h={92} />
      <rect className="il-ink" x="24" y="34" width="44" height="80" />
      <path className="il-mint-s" d="M32 48h22M38 60h24M38 72h16M32 84h26" />
      <rect className="il-soft" x="76" y="44" width="58" height="22" rx="4" />
      <rect className="il-blue" x="76" y="72" width="28" height="32" rx="4" />
      <rect className="il-mint" x="108" y="72" width="26" height="32" rx="4" />
      <circle className="il-pin" cx="150" cy="44" r="10" />
      <text className="il-step" x="150" y="48">1</text>
      <rect className="il-card" x="132" y="62" width="52" height="34" rx="8" />
      <path className="il-line" d="M140 74h36M140 84h24" />
      <text className="il-tag" x="24" y="128">Week 3 preview</text>
    </>
  ),
  'Launch and support': (
    <>
      <path className="il-soft" d="M0 112c40-10 70 4 100-4s70-10 100 0v32H0Z" />
      <g transform="rotate(35 82 64)">
        <path className="il-card" d="M82 18c14 12 20 34 16 62H66c-4-28 2-50 16-62Z" />
        <circle className="il-blue" cx="82" cy="46" r="8" />
        <path className="il-blue" d="M66 66l-12 14h14ZM98 66l12 14H96Z" />
        <path className="il-mint" d="M70 82h24l-6 18-6-8-6 8Z" />
      </g>
      <path className="il-arrow" d="M38 116c10-14 18-22 26-30" />
      <rect className="il-mint" x="124" y="70" width="62" height="24" rx="12" />
      <text className="il-tag" x="134" y="85">We're live</text>
      <rect className="il-card" x="124" y="30" width="56" height="30" rx="8" />
      <circle className="il-blue" cx="138" cy="45" r="6" />
      <path className="il-line" d="M150 41h22M150 50h14" />
    </>
  ),

  // ---------- Privacy page ----------
  Disclaimer: (
    <>
      <path className="il-card" d="M50 18h70l14 14v90H50Z" />
      <path className="il-line" d="M62 46h58M62 58h58M62 70h40M62 82h58M62 94h30" />
      <circle className="il-blue" cx="140" cy="94" r="22" />
      <path className="il-white-s" d="M140 88v16" />
      <circle className="il-white" cx="140" cy="81" r="2.6" />
    </>
  ),
  'Privacy policy': (
    <>
      <rect className="il-card" x="30" y="26" width="92" height="92" rx="8" />
      {['Name', 'Phone', 'Email'].map((l, i) => (
        <g key={l}>
          <text className="il-field" x="40" y={48 + i * 24}>{l}</text>
          <rect className="il-soft" x="40" y={52 + i * 24} width="70" height="8" rx="3" />
        </g>
      ))}
      <Shield x={150} y={34} />
    </>
  ),
  'Linking policy': (
    <>
      <Window x={20} y={34} w={64} h={60} />
      <rect className="il-soft" x="28" y="54" width="48" height="10" rx="3" />
      <rect className="il-soft" x="28" y="70" width="32" height="10" rx="3" />
      <Window x={116} y={46} w={64} h={60} />
      <rect className="il-mint" x="124" y="66" width="48" height="10" rx="3" />
      <rect className="il-soft" x="124" y="82" width="32" height="10" rx="3" />
      <rect className="il-blue-ring" x="78" y="62" width="26" height="14" rx="7" transform="rotate(-20 91 69)" />
      <rect className="il-blue-ring" x="96" y="68" width="26" height="14" rx="7" transform="rotate(-20 109 75)" />
    </>
  ),
  'Copyrights and trademarks': (
    <>
      <circle className="il-blue" cx="84" cy="70" r="40" />
      <circle className="il-bg" cx="84" cy="70" r="30" />
      <path className="il-blue-s" d="M98 58a18 18 0 1 0 0 24" />
      <rect className="il-mint" x="128" y="30" width="44" height="28" rx="6" />
      <text className="il-badge" x="150" y="49">TM</text>
      <rect className="il-card" x="128" y="76" width="44" height="28" rx="6" />
      <text className="il-badge" x="150" y="95">®</text>
    </>
  ),

  // ---------- About ----------
  'Practical innovation': (
    <>
      <circle className="il-mint" cx="86" cy="58" r="30" />
      <path className="il-ink-s" d="M74 96h24M77 104h18M70 54a16 16 0 1 1 32 0c0 9-6 11-6 20H76c0-9-6-11-6-20Z" />
      <circle className="il-blue" cx="140" cy="84" r="20" />
      <circle className="il-bg" cx="140" cy="84" r="7" />
      <path className="il-blue-teeth" d="M140 58v-4M140 114v-4M114 84h-4M170 84h-4M122 66l-3-3M161 105l-3-3M122 102l-3 3M158 66l3-3" />
    </>
  ),
  'One team, many skills': (
    <>
      {[[54, 'il-blue', '</>'], [100, 'il-mint', 'UI'], [146, 'il-blue', 'AI']].map(([x, c, t]) => (
        <g key={x}>
          <circle className={c} cx={x} cy="56" r="15" />
          <path className={c} d={`M${x - 24} 108a24 24 0 0 1 48 0Z`} />
          <rect className="il-card" x={x - 16} y="80" width="32" height="16" rx="8" />
          <text className="il-badge" x={x} y="91">{t}</text>
        </g>
      ))}
    </>
  ),
  'Your goals first': (
    <>
      {[44, 32, 20].map((r, i) => <circle key={r} className={['il-soft', 'il-card', 'il-blue'][i]} cx="86" cy="74" r={r} />)}
      <circle className="il-mint" cx="86" cy="74" r="7" />
      <path className="il-ink-s" d="M86 74V22" />
      <path className="il-mint" d="M86 22h44l-10 10 10 10H86Z" />
      <path className="il-ink-s" d="M86 22h44l-10 10 10 10H86Z" />
      <rect className="il-card" x="136" y="86" width="44" height="26" rx="6" />
      <path className="il-ink-s" d="M146 99l6 6 12-12" />
    </>
  ),
  Quality: (
    <>
      <path className="il-blue" d="M84 82l-12 40 16-8 10 14 8-40Z" />
      <path className="il-blue" d="M116 82l12 40-16-8-10 14-8-40Z" />
      <circle className="il-mint" cx="100" cy="62" r="34" />
      <circle className="il-card" cx="100" cy="62" r="24" />
      <path className="il-ink-s" d="M89 62l8 8 15-16" />
    </>
  ),
  'On-time delivery': (
    <>
      <rect className="il-card" x="34" y="30" width="86" height="84" rx="8" />
      <rect className="il-ink" x="34" y="30" width="86" height="18" rx="8" />
      <rect className="il-ink" x="34" y="40" width="86" height="8" />
      {[0, 1, 2, 3].map((c) => [0, 1, 2].map((r) => (
        <rect key={`${c}${r}`} className={c === 2 && r === 1 ? 'il-mint' : 'il-soft'} x={44 + c * 18} y={58 + r * 17} width="12" height="11" rx="2" />
      )))}
      <circle className="il-card" cx="146" cy="84" r="26" />
      <path className="il-ink-s" d="M146 70v14l10 6" />
      <Check cx={168} cy={62} r={10} />
    </>
  ),
  'Always improving': (
    <>
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} className={i === 3 ? 'il-mint' : 'il-blue'} x={36 + i * 32} y={102 - i * 18} width="32" height={14 + i * 18} rx="2" />
      ))}
      <path className="il-line" d="M30 116h140" />
      <path className="il-arrow" d="M40 70c20-40 80-50 120-34" />
      <path className="il-arrow-head" d="M150 28l12 8-10 9" />
    </>
  ),

  // ---------- Careers values ----------
  Transparency: (
    <>
      <rect className="il-card" x="40" y="24" width="84" height="96" rx="6" />
      {['Scope', 'Timeline', 'Price'].map((l, i) => (
        <g key={l}>
          <text className="il-field" x="50" y={46 + i * 22}>{l}</text>
          <path className="il-line" d={`M96 ${43 + i * 22}h18`} />
        </g>
      ))}
      <circle className="il-glass" cx="138" cy="80" r="22" />
      <path className="il-ink-thick" d="M154 96l16 16" />
      <path className="il-ink-s" d="M126 80c6-8 18-8 24 0-6 8-18 8-24 0Z" />
      <circle className="il-ink" cx="138" cy="80" r="3" />
    </>
  ),
  Togetherness: (
    <>
      <path className="il-blue" d="M40 40h40v14a8 8 0 1 0 0 16v14H40Z" />
      <path className="il-mint" d="M80 40h40v14a8 8 0 1 1 0 16v14H80V70a8 8 0 1 0 0-16Z" />
      <path className="il-blue" d="M120 40h40v44h-40V70a8 8 0 1 1 0-16Z" />
      <path className="il-ink-s" d="M40 40h120v44H40Z" />
      {[60, 100, 140].map((x, i) => (
        <g key={x}>
          <circle className={i === 1 ? 'il-mint' : 'il-blue'} cx={x} cy="104" r="7" />
          <path className="il-line" d={`M${x - 11} 124a11 11 0 0 1 22 0`} />
        </g>
      ))}
    </>
  ),
  Trust: (
    <>
      <path className="il-blue" d="M100 24 136 36v26c0 26-16 44-36 52-20-8-36-26-36-52V36Z" />
      <path className="il-ink-s" d="M100 24 136 36v26c0 26-16 44-36 52-20-8-36-26-36-52V36Z" />
      <path className="il-heart" d="M100 62c-8-12-26-4-18 10l18 18 18-18c8-14-10-22-18-10Z" />
    </>
  ),

  // ---------- Custom software ----------
  'Full-cycle development': (
    <>
      <circle className="il-ring" cx="100" cy="70" r="40" />
      {[
        [100, 30, 'Plan', 'il-blue', 0, -16],
        [140, 70, 'Design', 'il-blue', 26, 4],
        [100, 110, 'Build', 'il-blue', 0, 24],
        [60, 70, 'Launch', 'il-mint', -28, 4],
      ].map(([x, y, label, cls, dx, dy], i) => (
        <g key={label}>
          <circle className={cls} cx={x} cy={y} r="12" />
          <text className={i === 3 ? 'il-step il-step-dark' : 'il-step'} x={x} y={y + 4}>{i + 1}</text>
          <text className="il-label" x={x + dx} y={y + dy}>{label}</text>
        </g>
      ))}
      <path className="il-arrow-head" d="M128 40l6 8-9 2" />
    </>
  ),
  'Custom business tools': (
    <>
      <Window x={34} y={22} w={132} h={96} />
      <rect className="il-soft" x="44" y="44" width="50" height="28" rx="4" />
      <rect className="il-mint" x="102" y="44" width="54" height="28" rx="4" />
      <rect className="il-soft" x="44" y="80" width="112" height="8" rx="3" />
      <rect className="il-soft" x="44" y="94" width="80" height="8" rx="3" />
      <path className="il-ink-s" d="M52 64l10-8 8 5 16-11" />
      <text className="il-num" x="110" y="64">₹3.2L</text>
    </>
  ),
  'Legacy system upgrades': (
    <>
      <rect className="il-grey" x="22" y="40" width="56" height="44" rx="4" />
      <rect className="il-ink" x="30" y="48" width="40" height="22" rx="2" />
      <path className="il-line" d="M34 92h32" />
      <path className="il-arrow" d="M86 66h26" />
      <path className="il-arrow-head" d="M108 60l8 6-8 6" />
      <Window x={122} y={34} w={58} h={56} />
      <rect className="il-mint" x="130" y="54" width="20" height="28" rx="3" />
      <rect className="il-blue" x="154" y="62" width="18" height="20" rx="3" />
    </>
  ),
  'Grows with you': (
    <>
      <Bars />
      <path className="il-arrow" d="M44 80c30-6 60-26 100-56" />
      <path className="il-arrow-head" d="M134 22l12 1-4 11" />
    </>
  ),
  'Secure by default': <Shield />,
  'Easy to use': (
    <>
      <Window x={40} y={24} w={120} h={90} />
      <rect className="il-blue" x="62" y="56" width="76" height="22" rx="11" />
      <text className="il-btn" x="100" y="71">Save order</text>
      <path className="il-cursor" d="M126 74l0 26 7-7 6 12 5-2-6-12h10Z" />
    </>
  ),

  // ---------- Web applications ----------
  'Custom web applications': (
    <>
      <Window x={30} y={22} w={140} h={96} />
      <rect className="il-ink" x="30" y="34" width="30" height="84" />
      <rect className="il-soft" x="68" y="44" width="94" height="10" rx="3" />
      <rect className="il-soft" x="68" y="60" width="44" height="46" rx="4" />
      <rect className="il-mint" x="118" y="60" width="44" height="20" rx="4" />
      <rect className="il-blue" x="118" y="86" width="44" height="20" rx="4" />
      <path className="il-white-s" d="M38 48h14M38 60h14M38 72h14" />
    </>
  ),
  'Responsive websites': (
    <>
      <Window x={22} y={26} w={112} h={76} />
      <rect className="il-blue" x="32" y="46" width="54" height="10" rx="3" />
      <rect className="il-soft" x="32" y="62" width="92" height="30" rx="4" />
      <path className="il-line" d="M66 112h24M78 102v10" />
      <Phone x={140} y={46} w={38} h={70} />
      <rect className="il-blue" x="146" y="60" width="26" height="6" rx="2" />
      <rect className="il-soft" x="146" y="72" width="26" height="30" rx="3" />
    </>
  ),
  'E-commerce': (
    <>
      <path className="il-ink-s" d="M34 36h14l12 50h66l10-36H54" />
      <rect className="il-soft" x="62" y="54" width="20" height="18" rx="2" />
      <rect className="il-mint" x="88" y="54" width="20" height="18" rx="2" />
      <rect className="il-blue" x="112" y="54" width="16" height="18" rx="2" />
      <circle className="il-ink" cx="70" cy="100" r="7" />
      <circle className="il-ink" cx="118" cy="100" r="7" />
      <rect className="il-card" x="138" y="26" width="44" height="28" rx="4" />
      <rect className="il-ink" x="138" y="32" width="44" height="6" />
      <text className="il-num-s" x="146" y="50">₹2,499</text>
    </>
  ),
  'Built for search': (
    <>
      <rect className="il-card" x="26" y="26" width="120" height="18" rx="9" />
      <path className="il-line" d="M38 35h50" />
      {[56, 78, 100].map((y, i) => (
        <g key={y}>
          <rect className={i === 0 ? 'il-mint' : 'il-soft'} x="26" y={y} width="120" height="16" rx="4" />
          <text className="il-rank" x="34" y={y + 12}>{i + 1}</text>
        </g>
      ))}
      <circle className="il-glass" cx="156" cy="62" r="18" />
      <path className="il-ink-thick" d="M169 75l14 14" />
    </>
  ),
  'Scales with demand': (
    <>
      <path className="il-soft-fill" d="M20 112V96l30-6 22 4 26-30 22 10 26-36 34-8v82Z" />
      <path className="il-blue-s" d="M20 96l30-6 22 4 26-30 22 10 26-36 34-8" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect className="il-card" x="140" y={70 + i * 14} width="40" height="11" rx="3" />
          <circle className="il-mint" cx="148" cy={75.5 + i * 14} r="2.5" />
        </g>
      ))}
    </>
  ),
  'Protected data': (
    <>
      <Window x={26} y={30} w={100} h={80} />
      <rect className="il-soft" x="34" y="50" width="84" height="12" rx="6" />
      <text className="il-url" x="42" y="59">https://</text>
      <rect className="il-soft" x="34" y="70" width="60" height="8" rx="3" />
      <rect className="il-soft" x="34" y="84" width="74" height="8" rx="3" />
      <Shield x={150} y={36} />
    </>
  ),

  // ---------- Mobile apps ----------
  'Android and iOS': (
    <>
      <Phone x={50} y={30} w={44} h={82} />
      <Phone x={106} y={30} w={44} h={82} />
      <circle className="il-mint" cx="72" cy="66" r="12" />
      <rect className="il-blue" x="117" y="54" width="22" height="22" rx="6" />
      <rect className="il-soft" x="57" y="88" width="30" height="6" rx="3" />
      <rect className="il-soft" x="113" y="88" width="30" height="6" rx="3" />
    </>
  ),
  'Cross-platform with Flutter': (
    <>
      <rect className="il-ink" x="20" y="44" width="58" height="52" rx="6" />
      <text className="il-code" x="28" y="62">{'</>'}</text>
      <path className="il-mint-s" d="M28 74h30M28 84h20" />
      <path className="il-arrow" d="M84 62l26-18M84 78l26 18" />
      <Phone x={118} y={14} w={30} h={54} />
      <Phone x={152} y={72} w={30} h={54} />
      <rect className="il-blue" x="124" y="30" width="18" height="18" rx="4" />
      <rect className="il-blue" x="158" y="88" width="18" height="18" rx="4" />
    </>
  ),
  'Native development': (
    <>
      <Phone x={42} y={28} w={46} h={86} />
      <rect className="il-blue" x="50" y="46" width="30" height="40" rx="4" />
      <path className="il-gauge" d="M108 98a36 36 0 0 1 72 0" />
      <path className="il-gauge-on" d="M108 98a36 36 0 0 1 60-27" />
      <path className="il-ink-thick" d="M144 98l18-20" />
      <circle className="il-ink" cx="144" cy="98" r="5" />
    </>
  ),
  'Clear interfaces': (
    <>
      <Phone x={74} y={22} w={52} h={96} />
      <rect className="il-mint" x="82" y="40" width="36" height="20" rx="5" />
      <rect className="il-soft" x="82" y="66" width="36" height="14" rx="4" />
      <rect className="il-soft" x="82" y="84" width="36" height="14" rx="4" />
      <rect className="il-blue" x="82" y="102" width="36" height="8" rx="4" />
      <path className="il-cursor" d="M114 48l0 22 6-6 5 10 4-2-5-10h8Z" />
    </>
  ),
  'Smooth on any phone': (
    <>
      <Phone x={34} y={44} w={34} h={62} />
      <Phone x={80} y={32} w={40} h={78} />
      <Phone x={132} y={24} w={44} h={90} />
      <Check cx={51} cy={76} />
      <Check cx={100} cy={72} />
      <Check cx={154} cy={70} />
    </>
  ),
  'Ready to scale': (
    <>
      <path className="il-card" d="M64 74a22 22 0 0 1 8-42 28 28 0 0 1 52 4 20 20 0 0 1 8 38Z" />
      <path className="il-arrow" d="M100 64V44" />
      <path className="il-arrow-head" d="M94 50l6-8 6 8" />
      {[40, 70, 100, 130, 160].map((x, i) => (
        <g key={x}>
          <circle className={i % 2 ? 'il-mint' : 'il-blue'} cx={x} cy="100" r="7" />
          <path className="il-line" d={`M${x - 11} 120a11 11 0 0 1 22 0`} />
        </g>
      ))}
    </>
  ),

  // ---------- AI ----------
  'AI assistants and chatbots': (
    <>
      <rect className="il-soft" x="26" y="28" width="96" height="24" rx="12" />
      <rect className="il-mint" x="78" y="62" width="96" height="24" rx="12" />
      <rect className="il-soft" x="26" y="96" width="70" height="20" rx="10" />
      <path className="il-line" d="M38 40h60M90 74h60M38 106h40" />
      <rect className="il-blue" x="150" y="22" width="30" height="26" rx="8" />
      <circle className="il-white" cx="160" cy="35" r="3" />
      <circle className="il-white" cx="170" cy="35" r="3" />
      <path className="il-ink-s" d="M165 22v-6" />
    </>
  ),
  'Language and document AI': (
    <>
      <path className="il-card" d="M30 22h46l14 14v82H30Z" />
      <path className="il-line" d="M40 50h40M40 62h40M40 74h28M40 86h40M40 98h20" />
      <path className="il-arrow" d="M98 70h18" />
      <path className="il-arrow-head" d="M112 64l8 6-8 6" />
      {['Invoice', 'Date', 'Total'].map((l, i) => (
        <g key={l}>
          <rect className={i === 2 ? 'il-mint' : 'il-soft'} x="126" y={36 + i * 26} width="56" height="20" rx="4" />
          <text className="il-field" x="132" y={50 + i * 26}>{l}</text>
        </g>
      ))}
    </>
  ),
  'Computer vision': (
    <>
      <path className="il-ink-s" d="M30 46V30h16M154 30h16v16M170 94v16h-16M46 110H30V94" />
      <rect className="il-soft" x="56" y="58" width="36" height="36" rx="4" />
      <rect className="il-blue" x="100" y="50" width="44" height="44" rx="4" />
      <rect className="il-detect" x="96" y="46" width="52" height="52" rx="3" />
      <rect className="il-mint" x="96" y="34" width="44" height="12" rx="3" />
      <text className="il-tag" x="100" y="43">OK 98%</text>
    </>
  ),
  'Insight from your data': (
    <>
      <Bars x={36} base={114} heights={[30, 46, 38, 60]} accent={3} />
      <circle className="il-mint" cx="160" cy="48" r="20" />
      <path className="il-ink-s" d="M152 70h16M154 76h12M152 44a8 8 0 1 1 16 0c0 6-4 7-4 12h-8c0-5-4-6-4-12Z" />
    </>
  ),
  Automation: (
    <>
      <circle className="il-blue" cx="80" cy="64" r="26" />
      <circle className="il-bg" cx="80" cy="64" r="10" />
      <circle className="il-mint" cx="124" cy="88" r="18" />
      <circle className="il-bg" cx="124" cy="88" r="7" />
      <path className="il-arrow" d="M40 112c40 10 100 6 130-20" />
      <path className="il-arrow-head" d="M160 88l12 2-4 11" />
      <path className="il-blue-teeth" d="M80 32v-6M80 102v-6M48 64h-6M118 64h-6M57 41l-4-4M107 91l-4-4M57 87l-4 4M103 41l4-4" />
    </>
  ),
  Personalisation: (
    <>
      <circle className="il-blue" cx="58" cy="54" r="16" />
      <path className="il-blue" d="M30 108a28 28 0 0 1 56 0Z" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect className={i === 0 ? 'il-mint' : 'il-card'} x="104" y={30 + i * 28} width="70" height="22" rx="5" />
          <rect className="il-soft" x="110" y={36 + i * 28} width="10" height="10" rx="2" />
          <path className="il-line" d={`M126 ${41 + i * 28}h38`} />
        </g>
      ))}
      <path className="il-arrow" d="M80 60h16" />
    </>
  ),

  // ---------- Machine learning ----------
  'Predictive analytics': (
    <>
      <path className="il-line" d="M26 112h150M26 24v88" />
      <path className="il-blue-s" d="M30 96l22-10 20 6 22-22 18 6" />
      <path className="il-forecast" d="M112 76l20-14 22 4 22-24" />
      <path className="il-band" d="M112 76l20-24 22-4 22-30v40l-22 20-22 4-20 0Z" />
      <circle className="il-mint" cx="176" cy="42" r="5" />
    </>
  ),
  'Recommendation systems': (
    <>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect className={i === 1 ? 'il-mint-card' : 'il-card'} x={28 + i * 50} y={i === 1 ? 26 : 34} width="44" height="70" rx="6" />
          <rect className={i === 1 ? 'il-blue' : 'il-soft'} x={34 + i * 50} y={i === 1 ? 32 : 40} width="32" height="28" rx="4" />
          <path className="il-line" d={`M${34 + i * 50} ${i === 1 ? 72 : 80}h28`} />
        </g>
      ))}
      <path className="il-star" d="M100 98l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1Z" />
    </>
  ),
  'Pattern recognition': (
    <>
      {[[44, 92], [56, 80], [50, 104], [68, 96], [120, 46], [132, 58], [142, 40], [128, 34], [150, 54], [90, 76], [36, 60], [160, 96]].map(([x, y], i) => (
        <circle key={i} className={i >= 4 && i <= 8 ? 'il-blue' : 'il-soft-dot'} cx={x} cy={y} r="5" />
      ))}
      <ellipse className="il-detect" cx="135" cy="48" rx="28" ry="22" />
      <rect className="il-mint" x="150" y="16" width="38" height="14" rx="4" />
      <text className="il-tag" x="155" y="26">Found</text>
    </>
  ),
  'Decisions backed by data': (
    <>
      <path className="il-card" d="M44 20h80l14 14v86H44Z" />
      <Bars x={58} base={74} heights={[14, 24, 32]} accent={2} />
      <path className="il-line" d="M56 88h66M56 100h44" />
      <Check cx={146} cy={96} r={16} />
    </>
  ),
  'Grows with your data': (
    <>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <ellipse className={i === 2 ? 'il-mint' : 'il-blue'} cx="76" cy={96 - i * 22} rx="34" ry="10" />
          <path className={i === 2 ? 'il-mint' : 'il-blue'} d={`M42 ${96 - i * 22}v12a34 10 0 0 0 68 0v-12`} opacity="0.85" />
        </g>
      ))}
      <path className="il-arrow" d="M134 104V40" />
      <path className="il-arrow-head" d="M126 48l8-10 8 10" />
      <text className="il-num" x="146" y="76">+40%</text>
    </>
  ),
  'Keeps learning': (
    <>
      <path className="il-blue-s" d="M40 92c20-50 60-50 80-20s50 16 46-30" />
      <path className="il-arrow-head" d="M158 46l8-8 6 10" />
      {[[40, 92], [82, 54], [120, 72], [164, 42]].map(([x, y], i) => (
        <circle key={i} className={i === 3 ? 'il-mint' : 'il-card'} cx={x} cy={y} r="7" />
      ))}
      <path className="il-line" d="M30 116h140" />
    </>
  ),

  // ---------- Digital marketing ----------
  'Search engine optimisation': (
    <>
      <rect className="il-card" x="30" y="28" width="140" height="22" rx="11" />
      <circle className="il-glass-s" cx="46" cy="39" r="5" />
      <path className="il-line" d="M58 39h60" />
      <rect className="il-mint" x="30" y="62" width="140" height="22" rx="5" />
      <text className="il-rank" x="40" y="77">1</text>
      <path className="il-ink-s" d="M56 73h70" />
      <rect className="il-soft" x="30" y="92" width="140" height="18" rx="5" />
      <path className="il-pin" d="M156 66a8 8 0 0 1 16 0c0 7-8 14-8 14s-8-7-8-14Z" />
    </>
  ),
  'Social media marketing': (
    <>
      <Phone x={64} y={20} w={56} h={102} />
      <rect className="il-blue" x="72" y="38" width="40" height="34" rx="4" />
      <path className="il-line" d="M72 82h40M72 92h26" />
      <path className="il-heart" d="M140 44c-6-8-18-2-12 8l12 12 12-12c6-10-6-16-12-8Z" />
      <rect className="il-mint" x="132" y="76" width="42" height="18" rx="9" />
      <text className="il-tag" x="140" y="89">+128</text>
      <circle className="il-soft" cx="38" cy="54" r="10" />
      <circle className="il-soft" cx="44" cy="88" r="7" />
    </>
  ),
  'Google and Meta ads': (
    <>
      {[40, 28, 16].map((r, i) => (
        <circle key={r} className={['il-soft', 'il-card', 'il-blue'][i]} cx="84" cy="70" r={r} />
      ))}
      <circle className="il-mint" cx="84" cy="70" r="6" />
      <path className="il-ink-thick" d="M84 70l70-40" />
      <path className="il-ink-s" d="M148 22l10 6-4 10" />
    </>
  ),
  'Data-led strategy': (
    <>
      <circle className="il-soft" cx="66" cy="70" r="34" />
      <path className="il-blue" d="M66 70V36a34 34 0 0 1 32 46Z" />
      <path className="il-mint" d="M66 70l32 12a34 34 0 0 1-22 20Z" />
      <path className="il-line" d="M118 40h56M118 56h40M118 72h50M118 88h30" />
      <circle className="il-blue" cx="118" cy="104" r="4" />
      <path className="il-line" d="M128 104h40" />
    </>
  ),
  'Content that works': (
    <>
      <rect className="il-card" x="36" y="22" width="92" height="98" rx="6" />
      <rect className="il-blue" x="46" y="32" width="72" height="34" rx="4" />
      <path className="il-mint-fill" d="M46 66l20-16 14 10 12-8 26 14Z" />
      <path className="il-line" d="M46 78h72M46 90h72M46 102h48" />
      <path className="il-pen" d="M146 98l26-46 8 4-26 46-10 6Z" />
    </>
  ),
  'Conversion focus': (
    <>
      <path className="il-soft" d="M30 26h140l-40 40v0H70Z" />
      <path className="il-blue" d="M70 66h60l-18 24H88Z" />
      <path className="il-mint" d="M88 90h24v26H88Z" />
      {[50, 80, 110, 140].map((x) => <circle key={x} className="il-ink" cx={x} cy="18" r="4" />)}
      <circle className="il-ink" cx="100" cy="126" r="4" />
    </>
  ),
};


// Hand-drawn "before" doodles for the problems strip: warm paper, wobbly ink.
const sketches = {
  orders: (
    <>
      <rect className="sk" x="34" y="10" width="52" height="96" rx="9" />
      {[22, 36, 50, 64, 78].map((y, i) => (
        <rect key={y} className="sk-fill" x={i % 2 ? 48 : 40} y={y} width="32" height="10" rx="5" />
      ))}
      <text className="sk-text" x="88" y="40" style={{ fontSize: 20 }}>99+</text>
      <text className="sk-text" x="96" y="80">?</text>
    </>
  ),
  stock: (
    <>
      <rect className="sk" x="26" y="14" width="68" height="88" rx="3" />
      {[24, 34, 44, 54, 64, 74, 84, 94].map((y) => <circle key={y} className="sk-fill" cx="26" cy={y} r="2.5" />)}
      <path className="sk" d="M36 34c8-3 16 3 24 0s16 2 24-1M36 50c10 2 14-3 22 0M36 66c6-2 14 3 24-1s10 2 18 0M40 82l30-6" />
      <text className="sk-text" x="98" y="56">??</text>
    </>
  ),
  reports: (
    <>
      <rect className="sk" x="14" y="20" width="76" height="70" rx="3" />
      <path className="sk" d="M14 36h76M14 52h76M14 68h76M38 20v70M64 20v70" />
      <circle className="sk" cx="104" cy="34" r="14" />
      <path className="sk" d="M104 26v8l6 4" />
      <text className="sk-text" x="92" y="74">Fri</text>
    </>
  ),
  leads: (
    <>
      <rect className="sk" x="14" y="16" width="86" height="72" rx="4" />
      <path className="sk" d="M14 30h86" />
      <path className="sk" d="M30 48l26 18 26-18v26H30Z" />
      <text className="sk-text" x="104" y="62">0</text>
    </>
  ),
};

export function Sketch({ id }) {
  const body = sketches[id];
  if (!body) return null;
  return (
    <svg className="sketch" viewBox="0 0 120 112" aria-hidden="true" focusable="false">
      {body}
    </svg>
  );
}

// Larger hero scenes, one per service (wider canvas).
const HeroFrame = ({ children }) => {
  const id = useId();
  return (
    <svg className="il il-hero" viewBox="0 0 320 220" aria-hidden="true" focusable="false">
      <clipPath id={id}><rect x="0" y="0" width="320" height="220" rx="18" /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect className="il-bg" x="0" y="0" width="320" height="220" />
        {children}
      </g>
    </svg>
  );
};

const heroes = {

  privacy: (
    <>
      <path className="il-card" d="M40 30h110l20 20v140H40Z" />
      <text className="il-badge-dark" x="58" y="60" style={{ textAnchor: 'start' }}>Privacy policy</text>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <Check cx={62} cy={84 + i * 22} r={7} />
          <path className="il-line" d={`M76 ${84 + i * 22}h${i % 2 ? 56 : 76}`} />
        </g>
      ))}
      <g transform="translate(160 24) scale(1.6)">
        <path className="il-blue" d="M30 0 58 10v24c0 22-12 38-28 46C14 72 2 56 2 34V10Z" />
        <path className="il-ink-s" d="M30 0 58 10v24c0 22-12 38-28 46C14 72 2 56 2 34V10Z" />
        <rect className="il-mint" x="19" y="34" width="22" height="18" rx="3" />
        <path className="il-ink-s" d="M23 34v-6a7 7 0 0 1 14 0v6" />
      </g>
    </>
  ),

  about: (
    <>
      <path className="il-soft" d="M0 178c60-30 120-40 160-28s100 10 160-14v84H0Z" />
      <rect className="il-card" x="40" y="62" width="110" height="112" rx="6" />
      {[0, 1, 2].map((r) => [0, 1, 2].map((c) => (
        <rect key={`${r}${c}`} className={r === 1 && c === 1 ? 'il-mint' : 'il-soft'} x={54 + c * 30} y={78 + r * 26} width="22" height="16" rx="2" />
      )))}
      <rect className="il-ink" x="82" y="148" width="26" height="26" rx="2" />
      <text className="il-badge-dark" x="95" y="56">Erode</text>
      <path className="il-pin" d="M80 30a15 15 0 0 1 30 0c0 12-15 24-15 24S80 42 80 30Z" />
      <circle className="il-white" cx="95" cy="30" r="5" />
      {[[196, 'il-blue'], [240, 'il-mint'], [284, 'il-blue']].map(([x, c]) => (
        <g key={x}>
          <circle className={c} cx={x} cy="104" r="16" />
          <path className={c} d={`M${x - 26} 162a26 26 0 0 1 52 0Z`} />
        </g>
      ))}
      <rect className="il-card" x="186" y="34" width="108" height="36" rx="18" />
      <text className="il-field" x="200" y="57">Software for you</text>
    </>
  ),
  careers: (
    <>
      <Window x={26} y={40} w={170} h={120} />
      <rect className="il-ink" x="26" y="52" width="170" height="108" />
      <text className="il-code" x="40" y="78">{'<App />'}</text>
      <path className="il-mint-s" d="M40 94h80M52 108h96M52 122h60M40 136h70" />
      <path className="il-line" d="M80 172h62M111 160v12" />
      <circle className="il-blue" cx="248" cy="78" r="20" />
      <path className="il-blue" d="M214 156a34 34 0 0 1 68 0Z" />
      {[0, 1, 2].map((i) => (
        <rect key={i} className={i === 2 ? 'il-mint' : 'il-soft'} x={214 + i * 22} y={186 - i * 12} width="20" height={14 + i * 12} rx="2" />
      ))}
      <path className="il-sparkle" d="M290 30l4 10 10 4-10 4-4 10-4-10-10-4 10-4Z" />
    </>
  ),
  contact: (
    <>
      <path className="il-soft" d="M0 150l60-20 50 30 60-36 70 24 80-30v102H0Z" />
      <path className="il-line" d="M20 120l70 20 60-30 60 26 90-32" />
      <path className="il-pin" d="M138 52a22 22 0 0 1 44 0c0 18-22 36-22 36s-22-18-22-36Z" />
      <circle className="il-white" cx="160" cy="52" r="8" />
      <Phone x={30} y={40} w={60} h={110} />
      <rect className="il-mint" x="38" y="66" width="44" height="20" rx="10" />
      <rect className="il-soft" x="38" y="92" width="36" height="16" rx="8" />
      <rect className="il-card" x="214" y="42" width="84" height="56" rx="6" />
      <path className="il-ink-s" d="M214 46l42 30 42-30" />
      <rect className="il-blue" x="226" y="118" width="70" height="30" rx="15" />
      <text className="il-btn" x="261" y="137">Call us</text>
    </>
  ),
  software: (
    <>
      <Window x={24} y={26} w={210} h={150} />
      <rect className="il-ink" x="24" y="38" width="40" height="138" />
      {[54, 70, 86, 102].map((y, i) => <rect key={y} className={i === 0 ? 'il-mint' : 'il-dot'} x="34" y={y} width="20" height="8" rx="3" />)}
      <rect className="il-soft" x="74" y="50" width="46" height="30" rx="5" />
      <rect className="il-mint" x="128" y="50" width="46" height="30" rx="5" />
      <rect className="il-soft" x="182" y="50" width="42" height="30" rx="5" />
      <text className="il-num" x="134" y="70">₹3.2L</text>
      <Bars x={84} base={162} heights={[24, 38, 30, 52, 44]} accent={3} />
      <Phone x={232} y={70} w={62} h={118} />
      {[96, 120, 144].map((y, i) => <rect key={y} className={i === 0 ? 'il-blue' : 'il-soft'} x="242" y={y} width="42" height="18" rx="4" />)}
      <circle className="il-mint" cx="270" cy="40" r="18" />
      <path className="il-ink-s" d="M262 40l6 6 10-12" />
    </>
  ),
  web: (
    <>
      <Window x={22} y={22} w={230} h={160} />
      <rect className="il-blue" x="34" y="44" width="110" height="12" rx="4" />
      <rect className="il-soft" x="34" y="62" width="80" height="8" rx="3" />
      <rect className="il-mint" x="34" y="78" width="54" height="16" rx="8" />
      <rect className="il-soft" x="160" y="44" width="80" height="50" rx="6" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect className="il-card" x={34 + i * 72} y="108" width="62" height="62" rx="6" />
          <rect className={i === 1 ? 'il-mint' : 'il-soft'} x={40 + i * 72} y="114" width="50" height="30" rx="4" />
          <path className="il-line" d={`M${40 + i * 72} 156h36`} />
        </g>
      ))}
      <Phone x={238} y={84} w={58} h={110} />
      <rect className="il-blue" x="246" y="108" width="42" height="10" rx="3" />
      <rect className="il-soft" x="246" y="124" width="42" height="44" rx="4" />
      <rect className="il-card" x="214" y="28" width="92" height="24" rx="12" />
      <text className="il-rank" x="226" y="44">#1 on Google</text>
    </>
  ),
  mobile: (
    <>
      <Phone x={110} y={18} w={100} h={190} />
      <rect className="il-ink" x="122" y="40" width="76" height="30" rx="8" />
      <rect className="il-mint" x="128" y="48" width="8" height="8" rx="2" />
      <path className="il-white-s" d="M142 52h44M142 61h28" />
      {[80, 108, 136].map((y, i) => (
        <g key={y}>
          <rect className="il-card" x="122" y={y} width="76" height="22" rx="5" />
          <rect className={i === 0 ? 'il-blue' : 'il-soft'} x="128" y={y + 5} width="12" height="12" rx="3" />
          <path className="il-line" d={`M146 ${y + 11}h40`} />
        </g>
      ))}
      <rect className="il-blue" x="122" y="170" width="76" height="16" rx="8" />
      <rect className="il-card" x="26" y="56" width="70" height="40" rx="10" />
      <path className="il-star" d="M42 68l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z" />
      <text className="il-num" x="58" y="82">4.8</text>
      <rect className="il-mint" x="228" y="70" width="70" height="34" rx="10" />
      <text className="il-field" x="238" y="91">Order placed</text>
      <circle className="il-blue" cx="60" cy="150" r="20" />
      <path className="il-white-s" d="M52 150a8 8 0 0 1 16 0v6H52Zm6 10h4" />
      <rect className="il-soft" x="232" y="130" width="62" height="46" rx="8" />
      <Check cx={263} cy={153} r={12} />
    </>
  ),
  ai: (
    <>
      <rect className="il-card" x="22" y="26" width="150" height="168" rx="12" />
      <rect className="il-blue" x="34" y="38" width="26" height="22" rx="7" />
      <circle className="il-white" cx="42" cy="49" r="2.5" />
      <circle className="il-white" cx="52" cy="49" r="2.5" />
      <rect className="il-soft" x="34" y="70" width="110" height="22" rx="11" />
      <rect className="il-mint" x="58" y="100" width="102" height="22" rx="11" />
      <rect className="il-soft" x="34" y="130" width="90" height="22" rx="11" />
      <path className="il-line" d="M44 81h70M68 111h70M44 141h56" />
      <rect className="il-card" x="34" y="164" width="126" height="18" rx="9" />
      <path className="il-card" d="M196 34h70l18 18v118h-88Z" />
      <path className="il-line" d="M208 66h56M208 80h56M208 94h40" />
      {['Invoice no.', 'Total ₹'].map((l, i) => (
        <g key={l}>
          <rect className={i ? 'il-mint' : 'il-soft'} x="206" y={112 + i * 26} width="68" height="20" rx="4" />
          <text className="il-field" x="212" y={126 + i * 26}>{l}</text>
        </g>
      ))}
      <path className="il-sparkle" d="M290 26l4 10 10 4-10 4-4 10-4-10-10-4 10-4Z" />
    </>
  ),
  ml: (
    <>
      <Window x={22} y={24} w={200} h={150} />
      <path className="il-line" d="M38 160h170M38 48v112" />
      <path className="il-blue-s" d="M42 140l24-14 22 8 24-28 20 8" />
      <path className="il-band" d="M132 114l22-30 24-6 24-34v46l-24 22-24 4-22 -2Z" />
      <path className="il-forecast" d="M132 114l22-18 24 2 24-28" />
      <circle className="il-mint" cx="202" cy="70" r="6" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <ellipse className={i === 2 ? 'il-mint' : 'il-blue'} cx="266" cy={176 - i * 26} rx="34" ry="11" />
          <path className={i === 2 ? 'il-mint' : 'il-blue'} d={`M232 ${176 - i * 26}v14a34 11 0 0 0 68 0v-14`} opacity="0.85" />
        </g>
      ))}
      {[[248, 50], [262, 42], [276, 56], [256, 64], [284, 40]].map(([x, y], i) => <circle key={i} className="il-blue" cx={x} cy={y} r="4.5" />)}
      <ellipse className="il-detect" cx="266" cy="52" rx="28" ry="20" />
    </>
  ),
  digital: (
    <>
      <Phone x={118} y={18} w={92} h={186} />
      <rect className="il-blue" x="128" y="44" width="72" height="62" rx="6" />
      <path className="il-mint-fill" d="M128 106l22-20 14 12 12-8 24 16Z" />
      <path className="il-line" d="M128 118h72M128 130h50" />
      <path className="il-heart" d="M136 150c-4-6-14-2-9 6l9 9 9-9c5-8-5-12-9-6Z" />
      <text className="il-num" x="152" y="164">2.4k</text>
      <rect className="il-card" x="22" y="34" width="84" height="24" rx="12" />
      <circle className="il-glass-s" cx="36" cy="46" r="5" />
      <path className="il-line" d="M46 46h46" />
      <rect className="il-mint" x="22" y="66" width="84" height="20" rx="5" />
      <text className="il-rank" x="30" y="80">1</text>
      <path className="il-ink-s" d="M42 76h52" />
      {[54, 40, 26].map((r, i) => <circle key={r} className={['il-soft', 'il-card', 'il-blue'][i]} cx="58" cy="160" r={r * 0.6} />)}
      <circle className="il-mint" cx="58" cy="160" r="5" />
      <path className="il-soft" d="M226 40h76l-22 26h-32Z" />
      <path className="il-blue" d="M248 66h32l-10 14h-12Z" />
      <path className="il-mint" d="M258 80h12v16h-12Z" />
      <Bars x={232} base={196} heights={[20, 32, 48]} accent={2} />
    </>
  ),
};

export function HeroIllustration({ slug }) {
  const body = heroes[slug];
  return body ? <HeroFrame>{body}</HeroFrame> : null;
}

export default function Illustration({ name }) {
  const body = art[name];
  if (!body) return null;
  return <Frame>{body}</Frame>;
}

