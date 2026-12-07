// כוורת הידע — איורים מקוריים לשאלות (SVG בקוד). ציבורי, בלי תשובות: האיור מתאר את הסצנה בלבד.
// כל איור: viewBox 240x150, צבעי המותג. ART['c'+אינדקס] = { svg, alt }.
const ART = (() => {
  const INK = '#14233b', SKY = '#eaf4fc', BLUE = '#3090d8', GREEN = '#78a830', AMBER = '#f0a818', RED = '#d84830', PAPER = '#ffffff', PURPLE = '#7a4fd0';
  const wrap = (inner, bg = SKY) => `<svg viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round"><rect width="240" height="150" rx="16" fill="${bg}"/>${inner}</svg>`;
  const st = (w = 3) => `stroke="${INK}" stroke-width="${w}"`;
  const f = n => +n.toFixed(1);

  // סליל כפול אופקי. rungs: מערך צבעים לחוליות (או צבע יחיד)
  function helix(x0, x1, cy, amp, period, rungs, w = 3.5) {
    const pts = (ph) => { let d = ''; for (let x = x0; x <= x1; x += 4) { const y = cy + amp * Math.sin((x - x0) / period * 2 * Math.PI + ph); d += (d ? ' L' : 'M') + f(x) + ' ' + f(y); } return d; };
    let r = '', k = 0;
    for (let x = x0 + period / 8; x <= x1; x += period / 4) {
      const y1 = cy + amp * Math.sin((x - x0) / period * 2 * Math.PI), y2 = cy - (y1 - cy);
      const col = Array.isArray(rungs) ? rungs[k++ % rungs.length] : rungs;
      r += `<line x1="${f(x)}" y1="${f(y1)}" x2="${f(x)}" y2="${f(y2)}" stroke="${col}" stroke-width="${w}"/>`;
    }
    return `<path d="${pts(0)}" fill="none" ${st(w)}/><path d="${pts(Math.PI)}" fill="none" ${st(w)}/>` + r;
  }
  // גלגל שיניים
  function gear(cx, cy, n, ro, ri, fill, rot = 0, hub = .35) {
    let d = ''; const step = 2 * Math.PI / n;
    for (let i = 0; i < n; i++) {
      const a = rot + i * step, p = [[a - step * .27, ri], [a - step * .16, ro], [a + step * .16, ro], [a + step * .27, ri]];
      p.forEach(([t, r], j) => { d += (i === 0 && j === 0 ? 'M' : 'L') + f(cx + r * Math.cos(t)) + ' ' + f(cy + r * Math.sin(t)); });
    }
    return `<path d="${d}Z" fill="${fill}" ${st(3)}/><circle cx="${cx}" cy="${cy}" r="${f(ri * hub)}" fill="${PAPER}" ${st(3)}/>`;
  }
  const arrow = (x1, y1, x2, y2, col = INK, w = 3.5) => {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 8;
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${w}"/><path d="M${f(x2 - h * Math.cos(a - .5))} ${f(y2 - h * Math.sin(a - .5))} L${x2} ${y2} L${f(x2 - h * Math.cos(a + .5))} ${f(y2 - h * Math.sin(a + .5))}" fill="none" stroke="${col}" stroke-width="${w}"/>`;
  };

  const A = {};

  // 1. ציפור על חוט חשמל
  A.c1 = { alt: 'ציפור עומדת על חוט חשמל',
    svg: wrap(`
      <rect x="0" y="108" width="240" height="42" fill="#d9ecd0"/>
      <rect x="20" y="22" width="9" height="128" fill="#8a6a4a" ${st(2.5)}/><rect x="211" y="22" width="9" height="128" fill="#8a6a4a" ${st(2.5)}/>
      <rect x="10" y="30" width="29" height="7" rx="2" fill="#8a6a4a" ${st(2.5)}/><rect x="201" y="30" width="29" height="7" rx="2" fill="#8a6a4a" ${st(2.5)}/>
      <path d="M24 34 Q120 84 216 34" fill="none" ${st(3.5)}/>
      <g transform="translate(0,-27)">
        <path d="M92 60 L68 50 L72 66 L70 74 Z" fill="${BLUE}" ${st(2.5)}/>
        <ellipse cx="116" cy="64" rx="26" ry="17" fill="${AMBER}" ${st(3)}/>
        <path d="M100 62 Q112 78 128 66 Q116 58 100 62Z" fill="#e0920a" ${st(2.5)}/>
        <circle cx="139" cy="49" r="12" fill="${AMBER}" ${st(3)}/>
        <path d="M149 46 L163 51 L149 55 Z" fill="${RED}" ${st(2.5)}/>
        <circle cx="142" cy="46" r="2.6" fill="${INK}"/>
        <line x1="113" y1="80" x2="113" y2="86" ${st(3)}/><line x1="124" y1="80" x2="124" y2="86" ${st(3)}/>
      </g>`) };

  // 2. בקר: חיישן -> שבב -> מנוע
  A.c2 = { alt: 'חיישן, בקר ומנוע',
    svg: wrap(`
      <circle cx="36" cy="75" r="17" fill="${GREEN}" ${st(3)}/><circle cx="36" cy="75" r="6" fill="${PAPER}" ${st(2.5)}/>
      <path d="M53 75 H86" fill="none" ${st(3.5)}/>
      ${[52, 66, 80, 94].map(y => `<line x1="84" y1="${y}" x2="94" y2="${y}" ${st(3)}/><line x1="150" y1="${y}" x2="160" y2="${y}" ${st(3)}/>`).join('')}
      ${[100, 114, 128, 142].map(x => `<line x1="${x}" y1="38" x2="${x}" y2="46" ${st(3)}/><line x1="${x}" y1="104" x2="${x}" y2="112" ${st(3)}/>`).join('')}
      <rect x="92" y="46" width="60" height="58" rx="7" fill="${INK}" ${st(3)}/>
      <circle cx="104" cy="58" r="3.5" fill="${AMBER}"/><path d="M106 94 H138 M106 82 H130 M106 70 H138" stroke="${SKY}" stroke-width="3" fill="none"/>
      <path d="M160 75 H186" fill="none" ${st(3.5)}/>
      <circle cx="206" cy="75" r="19" fill="${BLUE}" ${st(3)}/>${gear(206, 75, 8, 14, 10, PAPER)}`) };

  // 3. אזור פרומוטר בתחילת גן
  A.c3 = { alt: 'סליל DNA עם דגל בתחילת הגן',
    svg: wrap(`${helix(52, 222, 84, 24, 56, [BLUE, GREEN, AMBER, RED])}
      <line x1="40" y1="30" x2="40" y2="96" ${st(3.5)}/><path d="M40 30 L72 40 L40 52 Z" fill="${RED}" ${st(3)}/>
      <path d="M198 128 H226" ${st(3.5)} fill="none"/><path d="M218 121 L228 128 L218 135" ${st(3.5)} fill="none"/>`) };

  // 4. מקרר ושמש
  A.c4 = { alt: 'מקרר עם שמש קטנה היוצאת מאחוריו',
    svg: wrap(`
      <g stroke="${AMBER}" stroke-width="4">${Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5; return `<line x1="${f(160 + 27 * Math.cos(a))}" y1="${f(48 + 27 * Math.sin(a))}" x2="${f(160 + 38 * Math.cos(a))}" y2="${f(48 + 38 * Math.sin(a))}"/>`; }).join('')}</g>
      <circle cx="160" cy="48" r="22" fill="${AMBER}" ${st(3)}/>
      <rect x="70" y="12" width="76" height="130" rx="9" fill="${PAPER}" ${st(3.5)}/>
      <line x1="70" y1="52" x2="146" y2="52" ${st(3.5)}/>
      <line x1="80" y1="28" x2="80" y2="40" ${st(4)}/><line x1="80" y1="70" x2="80" y2="92" ${st(4)}/>
      <g stroke="${BLUE}" stroke-width="3.2"><line x1="112" y1="24" x2="112" y2="42"/><line x1="103" y1="29" x2="121" y2="37"/><line x1="121" y1="29" x2="103" y2="37"/></g>
      <rect x="70" y="138" width="76" height="6" rx="2" fill="${INK}"/>`) };

  // 5. רובוט עם שני מנועים (מבט מלמעלה), הימני מהיר יותר
  A.c5 = { alt: 'רובוט עם שני גלגלים: הצד הימני מסתובב מהר יותר',
    svg: wrap(`
      <rect x="86" y="60" width="14" height="46" rx="4" fill="${INK}"/><rect x="140" y="60" width="14" height="46" rx="4" fill="${INK}"/>
      <rect x="96" y="56" width="48" height="54" rx="12" fill="${BLUE}" ${st(3)}/>
      <circle cx="120" cy="72" r="7" fill="${PAPER}" ${st(2.5)}/><circle cx="120" cy="72" r="2.6" fill="${INK}"/>
      <rect x="108" y="88" width="24" height="9" rx="3" fill="${AMBER}" ${st(2)}/>
      ${arrow(93, 54, 93, 30, GREEN)}${arrow(147, 54, 147, 8, GREEN)}
      <path d="M180 120 Q196 70 176 30" fill="none" stroke="${INK}" stroke-width="2.5" stroke-dasharray="3 6"/>`) };

  // 6. נזק UV ואור כחול
  A.c6 = { alt: 'DNA, קרני UV ואור כחול',
    svg: wrap(`${helix(40, 200, 88, 22, 64, [GREEN, BLUE])}
      <g stroke="${PURPLE}" stroke-width="3.5" fill="none"><path d="M60 8 l10 22 M84 6 l10 22 M108 8 l10 22"/><path d="M64 22 l6 8 -10 -2 M88 20 l6 8 -10 -2 M112 22 l6 8 -10 -2"/></g>
      <g fill="${RED}"><circle cx="96" cy="88" r="5.5"/><circle cx="160" cy="88" r="5.5"/></g>
      <g stroke="${BLUE}" stroke-width="4"><path d="M150 14 q8 -8 16 0 t16 0 t16 0"/><path d="M150 26 q8 -8 16 0 t16 0 t16 0"/><path d="M150 38 q8 -8 16 0 t16 0 t16 0"/></g>
      <text x="22" y="132" font-size="13" font-weight="700" fill="${PURPLE}" font-family="Arial,sans-serif">UV</text>
      <text x="196" y="132" font-size="13" font-weight="700" fill="${BLUE}" font-family="Arial,sans-serif">blue</text>`) };

  // 7. משימה: מעגל חשמלי פתוח
  A.c7 = { alt: 'מעגל חשמלי עם סוללה, נורה ופער פתוח',
    svg: wrap(`
      <path d="M44 40 H96 M144 40 H196 V82 M196 118 H150 M90 118 H44 V80" fill="none" ${st(3.5)}/>
      <g transform="translate(34,80)"><rect x="0" y="-14" width="20" height="44" rx="3" fill="${PAPER}" ${st(3)}/><rect x="4" y="-10" width="12" height="22" fill="${GREEN}"/></g>
      <circle cx="120" cy="40" r="22" fill="#fff6d6" ${st(3)}/><path d="M110 50 L114 34 M130 50 L126 34 M114 34 Q120 24 126 34" fill="none" stroke="${AMBER}" stroke-width="3"/>
      <circle cx="196" cy="90" r="6" fill="${RED}" ${st(2.5)}/><circle cx="196" cy="112" r="6" fill="${RED}" ${st(2.5)}/>
      <circle cx="150" cy="118" r="6" fill="${BLUE}" ${st(2.5)}/><circle cx="90" cy="118" r="6" fill="${BLUE}" ${st(2.5)}/>
      <text x="118" y="126" font-size="20" font-weight="800" fill="${INK}" font-family="Arial,sans-serif" text-anchor="middle">?</text>`) };

  // 8. משימה: שני גלגלי שיניים בגדלים שונים
  A.c8 = { alt: 'שני גלגלי שיניים בגדלים שונים',
    svg: wrap(`${gear(88, 78, 14, 50, 42, BLUE, .1)}${gear(163, 94, 8, 30, 23, AMBER, .3)}
      <path d="M62 24 q-14 12 -2 28" fill="none" ${st(3)}/><path d="M56 48 l4 6 6 -6" fill="none" ${st(3)}/>
      <path d="M196 60 q16 10 6 28" fill="none" ${st(3)}/><path d="M198 84 l4 6 5 -7" fill="none" ${st(3)}/>`) };

  // 9. משימה: דגם DNA עם ארבעה בסיסים
  A.c9 = { alt: 'דגם סליל כפול עם ארבעה סוגי בסיסים בצבעים שונים',
    svg: wrap(`${helix(22, 218, 76, 30, 78, [RED, GREEN, AMBER, BLUE], 5)}
      <g font-family="Arial,sans-serif" font-weight="800" font-size="13">
        <circle cx="64" cy="130" r="9" fill="${RED}"/><text x="64" y="135" text-anchor="middle" fill="#fff">A</text>
        <circle cx="104" cy="130" r="9" fill="${GREEN}"/><text x="104" y="135" text-anchor="middle" fill="#fff">T</text>
        <circle cx="144" cy="130" r="9" fill="${AMBER}"/><text x="144" y="135" text-anchor="middle" fill="${INK}">C</text>
        <circle cx="184" cy="130" r="9" fill="${BLUE}"/><text x="184" y="135" text-anchor="middle" fill="#fff">G</text></g>`) };

  // 10. נהר זורם
  A.c10 = { alt: 'נהר זורם במורד גבעה',
    svg: wrap(`
      <path d="M0 150 V70 Q40 40 90 62 T240 98 V150 Z" fill="#cfe5b8" ${st(3)}/>
      <path d="M-6 52 Q40 28 84 50 Q120 66 150 78 Q190 94 246 86" fill="none" stroke="${BLUE}" stroke-width="22"/>
      <path d="M-6 52 Q40 28 84 50 Q120 66 150 78 Q190 94 246 86" fill="none" stroke="#9fd2f6" stroke-width="12"/>
      ${arrow(36, 38, 64, 40, PAPER, 4)}${arrow(126, 70, 156, 80, PAPER, 4)}${arrow(188, 88, 218, 92, PAPER, 4)}
      <circle cx="40" cy="118" r="12" fill="${GREEN}" ${st(2.5)}/><circle cx="190" cy="124" r="9" fill="${GREEN}" ${st(2.5)}/>`) };

  // 11. הילוכים 60 ו-20 שיניים
  A.c11 = { alt: 'גלגל שיניים גדול וגלגל קטן המחוברים זה לזה',
    svg: wrap(`${gear(88, 84, 18, 58, 50, BLUE, .05, .42)}${gear(178, 104, 6, 27, 20, AMBER, .2, .6)}
      <g font-family="Arial,sans-serif" font-weight="800" text-anchor="middle"><text x="88" y="91" font-size="19" fill="${INK}">60</text><text x="178" y="108" font-size="12" fill="${INK}">20</text></g>
      <path d="M52 20 q26 -14 54 0" fill="none" ${st(3)}/><path d="M100 12 l7 8 -10 3" fill="none" ${st(3)}/>
      <text x="30" y="22" font-size="14" font-weight="700" fill="${INK}" font-family="Arial,sans-serif" text-anchor="middle">120</text>`) };

  // 12. תא שמתחלק עם תמרור עצור
  A.c12 = { alt: 'תא מתחלק ותמרור עצור',
    svg: wrap(`
      <ellipse cx="78" cy="78" rx="38" ry="34" fill="#d9ecd0" ${st(3)}/><circle cx="72" cy="74" r="11" fill="${GREEN}" ${st(2.5)}/>
      <ellipse cx="128" cy="86" rx="34" ry="30" fill="#d9ecd0" ${st(3)}/><circle cx="132" cy="90" r="10" fill="${GREEN}" ${st(2.5)}/>
      <path d="M108 52 q8 26 0 52" fill="none" ${st(2.5)}/>
      <path d="M182 34 h26 l14 14 v26 l-14 14 h-26 l-14 -14 v-26 Z" fill="${RED}" ${st(3)}/>
      <rect x="180" y="55" width="30" height="8" rx="2" fill="${PAPER}"/>
      <line x1="195" y1="88" x2="195" y2="140" ${st(4)}/>`) };

  return A;
})();
