// MINDLEVEL 인포그래픽 SVG 일러스트 & 차트 생성기
// - 퀴즈 12종 인포그래픽 일러스트 (4축 EI/SN/TF/JP x 3단계 단일/묘사/상황)
// - 결과 보고서용 4축 성향 레이더(다이아몬드) SVG 차트
// - 유형 희귀도 도넛 게이지 SVG 차트

window.MBTI_INFOGRAPHICS = (function () {
  const AXIS_META = {
    EI: { label: '에너지 방향 · E / I', color: '#2f67bd', bg: '#eef5ff', soft: '#d9e8ff' },
    SN: { label: '인식 방식 · S / N', color: '#f97316', bg: '#fff5eb', soft: '#ffe2c7' },
    TF: { label: '판단 기준 · T / F', color: '#8b5cf6', bg: '#f5f0ff', soft: '#e4d8ff' },
    JP: { label: '생활 양식 · J / P', color: '#10a66a', bg: '#ecfdf5', soft: '#cbf5e0' }
  };

  // 12 crisp infographic scenes (viewBox 0 0 320 112)
  const SCENES = {
    // ================= EI (Blue / Cyan) =================
    EI_1: `
      <svg viewBox="0 0 320 112" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="320" height="112" rx="16" fill="#eef5ff"/>
        <circle cx="92" cy="56" r="34" fill="#d9e9ff"/>
        <circle cx="92" cy="56" r="22" fill="#2f67bd"/>
        <circle cx="92" cy="49" r="6" fill="#ffffff"/>
        <path d="M81 66 C81 59 103 59 103 66" fill="#ffffff"/>
        <circle cx="50" cy="40" r="8" fill="#5bd2f4"/>
        <circle cx="132" cy="38" r="7" fill="#7e61ff"/>
        <path d="M60 44 L72 50 M114 48 L124 42" stroke="#2f67bd" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="3 3"/>
        <rect x="148" y="45" width="24" height="22" rx="11" fill="#ffffff" stroke="#bfd5fa" stroke-width="1.5"/>
        <text x="160" y="60" text-anchor="middle" font-size="11" font-weight="800" fill="#2f67bd">VS</text>
        <circle cx="228" cy="56" r="34" fill="#e5e1ff"/>
        <circle cx="228" cy="56" r="22" fill="#5d68eb"/>
        <path d="M220 50 Q228 43 236 50 Q232 63 228 65 Q224 63 220 50 Z" fill="#ffffff" opacity="0.95"/>
        <circle cx="262" cy="36" r="5" fill="#ffb136"/>
        <text x="92" y="102" text-anchor="middle" font-size="10.5" font-weight="700" fill="#245ea7">외부 에너지 E</text>
        <text x="228" y="102" text-anchor="middle" font-size="10.5" font-weight="700" fill="#5143ba">내면 충전 I</text>
      </svg>`,
    EI_2: `
      <svg viewBox="0 0 320 112" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="320" height="112" rx="16" fill="#eef5ff"/>
        <rect x="42" y="28" width="96" height="48" rx="12" fill="#ffffff" stroke="#bdd5fc" stroke-width="2"/>
        <rect x="52" y="39" width="20" height="26" rx="4" fill="#2f67bd"/>
        <rect x="76" y="39" width="20" height="26" rx="4" fill="#5bd2f4"/>
        <rect x="100" y="39" width="20" height="26" rx="4" fill="#7e61ff"/>
        <rect x="138" y="44" width="6" height="16" rx="3" fill="#2f67bd"/>
        <path d="M158 52 H174 M168 46 L174 52 L168 58" stroke="#2f67bd" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="184" y="24" width="94" height="56" rx="14" fill="#ffffff" stroke="#d5d0fb" stroke-width="2"/>
        <circle cx="210" cy="48" r="11" fill="#e9e6ff"/>
        <path d="M206 48 A6 6 0 1 1 213 54 A4.5 4.5 0 1 0 206 48 Z" fill="#5d68eb"/>
        <rect x="228" y="40" width="38" height="7" rx="3.5" fill="#d9e4ff"/>
        <rect x="228" y="53" width="28" height="7" rx="3.5" fill="#e8e4ff"/>
        <text x="90" y="99" text-anchor="middle" font-size="10.5" font-weight="700" fill="#245ea7">소통으로 충전</text>
        <text x="231" y="99" text-anchor="middle" font-size="10.5" font-weight="700" fill="#5143ba">고요로 회복</text>
      </svg>`,
    EI_3: `
      <svg viewBox="0 0 320 112" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="320" height="112" rx="16" fill="#eef5ff"/>
        <rect x="30" y="20" width="114" height="64" rx="14" fill="#ffffff" stroke="#bdd5fc" stroke-width="1.8"/>
        <circle cx="62" cy="46" r="10" fill="#2f67bd"/>
        <circle cx="88" cy="42" r="11" fill="#5bd2f4"/>
        <circle cx="114" cy="46" r="10" fill="#7e61ff"/>
        <rect x="48" y="62" width="78" height="10" rx="5" fill="#e6f0ff"/>
        <rect x="176" y="20" width="114" height="64" rx="14" fill="#ffffff" stroke="#d5d0fb" stroke-width="1.8"/>
        <rect x="196" y="34" width="38" height="34" rx="6" fill="#eef0ff" stroke="#7e61ff" stroke-width="1.8"/>
        <circle cx="256" cy="48" r="12" fill="#5d68eb"/>
        <rect x="242" y="64" width="28" height="8" rx="4" fill="#e3dfff"/>
        <text x="87" y="100" text-anchor="middle" font-size="10.5" font-weight="700" fill="#245ea7">함께하는 활기</text>
        <text x="233" y="100" text-anchor="middle" font-size="10.5" font-weight="700" fill="#5143ba">혼자만의 몰입</text>
      </svg>`,

    // ================= SN (Orange / Amber) =================
    SN_1: `
      <svg viewBox="0 0 320 112" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="320" height="112" rx="16" fill="#fff5eb"/>
        <circle cx="88" cy="52" r="24" fill="#ffffff" stroke="#f97316" stroke-width="3.2"/>
        <line x1="106" y1="70" x2="122" y2="84" stroke="#f97316" stroke-width="5" stroke-linecap="round"/>
        <rect x="77" y="43" width="22" height="6" rx="3" fill="#fed7aa"/>
        <rect x="77" y="53" width="16" height="6" rx="3" fill="#fb923c"/>
        <rect x="148" y="45" width="24" height="22" rx="11" fill="#ffffff" stroke="#fed7aa" stroke-width="1.5"/>
        <text x="160" y="60" text-anchor="middle" font-size="11" font-weight="800" fill="#ea580c">VS</text>
        <circle cx="228" cy="48" r="26" fill="#ffedd5"/>
        <path d="M228 24 L233 41 L250 46 L233 51 L228 68 L223 51 L206 46 L223 41 Z" fill="#f97316"/>
        <circle cx="260" cy="30" r="4.5" fill="#ffb136"/>
        <circle cx="198" cy="68" r="3.5" fill="#8b5cf6"/>
        <text x="92" y="102" text-anchor="middle" font-size="10.5" font-weight="700" fill="#c2410c">사실·관찰 S</text>
        <text x="228" y="102" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d97706">직관·영감 N</text>
      </svg>`,
    SN_2: `
      <svg viewBox="0 0 320 112" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="320" height="112" rx="16" fill="#fff5eb"/>
        <rect x="34" y="22" width="108" height="62" rx="12" fill="#ffffff" stroke="#fdba74" stroke-width="2"/>
        <rect x="46" y="34" width="14" height="14" rx="4" fill="#f97316"/>
        <rect x="66" y="38" width="60" height="6" rx="3" fill="#fed7aa"/>
        <rect x="46" y="56" width="14" height="14" rx="4" fill="#ffb136"/>
        <rect x="66" y="60" width="48" height="6" rx="3" fill="#fde68a"/>
        <rect x="178" y="22" width="108" height="62" rx="12" fill="#ffffff" stroke="#fdba74" stroke-width="2"/>
        <circle cx="204" cy="44" r="7" fill="#f97316"/>
        <circle cx="234" cy="34" r="6" fill="#ffb136"/>
        <circle cx="260" cy="52" r="8" fill="#8b5cf6"/>
        <circle cx="226" cy="66" r="6" fill="#5bd2f4"/>
        <path d="M204 44 L234 34 L260 52 L226 66 Z" stroke="#fb923c" stroke-width="2"/>
        <text x="88" y="100" text-anchor="middle" font-size="10.5" font-weight="700" fill="#c2410c">검증된 세부 사실</text>
        <text x="232" y="100" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d97706">숨은 패턴 연결</text>
      </svg>`,
    SN_3: `
      <svg viewBox="0 0 320 112" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="320" height="112" rx="16" fill="#fff5eb"/>
        <rect x="34" y="22" width="108" height="62" rx="12" fill="#ffffff" stroke="#fdba74" stroke-width="1.8"/>
        <path d="M48 68 L68 48 L86 58 L112 36 L128 46" stroke="#f97316" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="112" cy="36" r="5" fill="#ea580c"/>
        <rect x="178" y="22" width="108" height="62" rx="12" fill="#ffffff" stroke="#fdba74" stroke-width="1.8"/>
        <circle cx="232" cy="48" r="18" fill="#ffedd5"/>
        <path d="M232 34 C240 34 244 40 244 46 C244 51 240 54 238 58 H226 C224 54 220 51 220 46 C220 40 224 34 232 34 Z" fill="#f97316"/>
        <rect x="226" y="61" width="12" height="4" rx="2" fill="#9a3412"/>
        <text x="88" y="100" text-anchor="middle" font-size="10.5" font-weight="700" fill="#c2410c">현실 데이터</text>
        <text x="232" y="100" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d97706">새로운 가능성</text>
      </svg>`,

    // ================= TF (Purple / Pink) =================
    TF_1: `
      <svg viewBox="0 0 320 112" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="320" height="112" rx="16" fill="#f5f0ff"/>
        <line x1="90" y1="26" x2="90" y2="78" stroke="#7c3aed" stroke-width="3" stroke-linecap="round"/>
        <line x1="56" y1="38" x2="124" y2="38" stroke="#7c3aed" stroke-width="3" stroke-linecap="round"/>
        <path d="M56 38 L46 60 H66 Z" fill="#c4b5fd"/>
        <path d="M124 38 L114 60 H134 Z" fill="#8b5cf6"/>
        <rect x="74" y="76" width="32" height="6" rx="3" fill="#7c3aed"/>
        <rect x="148" y="45" width="24" height="22" rx="11" fill="#ffffff" stroke="#ddd6fe" stroke-width="1.5"/>
        <text x="160" y="60" text-anchor="middle" font-size="11" font-weight="800" fill="#7c3aed">VS</text>
        <circle cx="230" cy="52" r="28" fill="#fce7f3"/>
        <path d="M230 68 C230 68 208 55 208 42 C208 35 214 31 220 31 C224 31 228 34 230 37 C232 34 236 31 240 31 C246 31 252 35 252 42 C252 55 230 68 230 68 Z" fill="#ec4899"/>
        <text x="90" y="102" text-anchor="middle" font-size="10.5" font-weight="700" fill="#6d28d9">논리·원칙 T</text>
        <text x="230" y="102" text-anchor="middle" font-size="10.5" font-weight="700" fill="#be185d">공감·마음 F</text>
      </svg>`,
    TF_2: `
      <svg viewBox="0 0 320 112" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="320" height="112" rx="16" fill="#f5f0ff"/>
        <rect x="34" y="22" width="108" height="62" rx="12" fill="#ffffff" stroke="#d8b4fe" stroke-width="2"/>
        <rect x="46" y="34" width="34" height="14" rx="5" fill="#8b5cf6"/>
        <rect x="96" y="34" width="34" height="14" rx="5" fill="#c4b5fd"/>
        <rect x="70" y="58" width="36" height="14" rx="5" fill="#6d28d9"/>
        <path d="M80 41 H96 M88 48 V58" stroke="#7c3aed" stroke-width="2"/>
        <rect x="178" y="22" width="108" height="62" rx="12" fill="#ffffff" stroke="#fbcfe8" stroke-width="2"/>
        <rect x="192" y="32" width="46" height="22" rx="11" fill="#f472b6"/>
        <rect x="224" y="50" width="48" height="22" rx="11" fill="#a78bfa"/>
        <text x="88" y="100" text-anchor="middle" font-size="10.5" font-weight="700" fill="#6d28d9">객관적 구조 분석</text>
        <text x="232" y="100" text-anchor="middle" font-size="10.5" font-weight="700" fill="#be185d">따뜻한 감정 교류</text>
      </svg>`,
    TF_3: `
      <svg viewBox="0 0 320 112" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="320" height="112" rx="16" fill="#f5f0ff"/>
        <rect x="34" y="22" width="108" height="62" rx="12" fill="#ffffff" stroke="#d8b4fe" stroke-width="1.8"/>
        <circle cx="88" cy="53" r="20" stroke="#8b5cf6" stroke-width="3" fill="#f3e8ff"/>
        <circle cx="88" cy="53" r="10" stroke="#7c3aed" stroke-width="2.5" fill="#ffffff"/>
        <circle cx="88" cy="53" r="4" fill="#6d28d9"/>
        <rect x="178" y="22" width="108" height="62" rx="12" fill="#ffffff" stroke="#fbcfe8" stroke-width="1.8"/>
        <circle cx="218" cy="48" r="12" fill="#f472b6"/>
        <circle cx="246" cy="48" r="12" fill="#a78bfa" opacity="0.88"/>
        <path d="M226 68 Q232 74 238 68" stroke="#ec4899" stroke-width="2.5" stroke-linecap="round"/>
        <text x="88" y="100" text-anchor="middle" font-size="10.5" font-weight="700" fill="#6d28d9">핵심 해결 중심</text>
        <text x="232" y="100" text-anchor="middle" font-size="10.5" font-weight="700" fill="#be185d">관계 조화 중심</text>
      </svg>`,

    // ================= JP (Emerald / Teal) =================
    JP_1: `
      <svg viewBox="0 0 320 112" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="320" height="112" rx="16" fill="#ecfdf5"/>
        <rect x="52" y="22" width="76" height="62" rx="12" fill="#ffffff" stroke="#10a66a" stroke-width="2.2"/>
        <rect x="52" y="22" width="76" height="16" rx="10" fill="#10a66a"/>
        <path d="M66 52 L72 58 L82 46" stroke="#10a66a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="88" y="50" width="28" height="5" rx="2.5" fill="#a7f3d0"/>
        <path d="M66 68 L72 74 L82 62" stroke="#10a66a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="88" y="66" width="22" height="5" rx="2.5" fill="#a7f3d0"/>
        <rect x="148" y="45" width="24" height="22" rx="11" fill="#ffffff" stroke="#a7f3d0" stroke-width="1.5"/>
        <text x="160" y="60" text-anchor="middle" font-size="11" font-weight="800" fill="#059669">VS</text>
        <circle cx="230" cy="52" r="28" fill="#e0f2fe"/>
        <path d="M206 52 L248 34 L238 68 L226 56 Z" fill="#0ea5e9"/>
        <path d="M226 56 L248 34" stroke="#ffffff" stroke-width="2"/>
        <text x="90" y="102" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">체계·계획 J</text>
        <text x="230" y="102" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">유연·즉흥 P</text>
      </svg>`,
    JP_2: `
      <svg viewBox="0 0 320 112" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="320" height="112" rx="16" fill="#ecfdf5"/>
        <rect x="34" y="22" width="108" height="62" rx="12" fill="#ffffff" stroke="#6ee7b7" stroke-width="2"/>
        <circle cx="62" cy="53" r="15" fill="#d1fae5" stroke="#10a66a" stroke-width="2.2"/>
        <path d="M62 45 V53 L68 56" stroke="#047857" stroke-width="2.2" stroke-linecap="round"/>
        <rect x="86" y="42" width="44" height="7" rx="3.5" fill="#10a66a"/>
        <rect x="86" y="55" width="34" height="7" rx="3.5" fill="#a7f3d0"/>
        <rect x="178" y="22" width="108" height="62" rx="12" fill="#ffffff" stroke="#7dd3fc" stroke-width="2"/>
        <path d="M194 66 Q216 32 236 52 T272 34" stroke="#0ea5e9" stroke-width="3" stroke-linecap="round" fill="none"/>
        <circle cx="194" cy="66" r="4.5" fill="#10a66a"/>
        <circle cx="236" cy="52" r="4.5" fill="#ffb136"/>
        <circle cx="272" cy="34" r="5" fill="#0284c7"/>
        <text x="88" y="100" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">정해진 루틴</text>
        <text x="232" y="100" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">열린 흐름 탐색</text>
      </svg>`,
    JP_3: `
      <svg viewBox="0 0 320 112" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="320" height="112" rx="16" fill="#ecfdf5"/>
        <rect x="34" y="22" width="108" height="62" rx="12" fill="#ffffff" stroke="#6ee7b7" stroke-width="1.8"/>
        <rect x="52" y="34" width="22" height="38" rx="5" fill="#10a66a"/>
        <rect x="78" y="42" width="22" height="30" rx="5" fill="#34d399"/>
        <rect x="104" y="48" width="22" height="24" rx="5" fill="#a7f3d0"/>
        <rect x="178" y="22" width="108" height="62" rx="12" fill="#ffffff" stroke="#7dd3fc" stroke-width="1.8"/>
        <circle cx="232" cy="53" r="20" fill="#e0f2fe" stroke="#0ea5e9" stroke-width="2.2"/>
        <polygon points="232,37 238,53 232,69 226,53" fill="#0284c7"/>
        <circle cx="232" cy="53" r="3" fill="#ffffff"/>
        <text x="88" y="100" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">단계별 완수</text>
        <text x="232" y="100" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">상황별 임기응변</text>
      </svg>`
  };

  function getQuestionGraphic(axis, stage) {
    const key = `${axis}_${stage}`;
    const meta = AXIS_META[axis] || AXIS_META.EI;
    const svg = SCENES[key] || SCENES.EI_1;
    return { meta, svg };
  }

  // 4-Axis Infographic Diamond Radar Chart for Result Report
  function createRadarSvg(scores) {
    const cx = 130;
    const cy = 96;
    const maxR = 62;
    // Top: I/E strength, Right: N/S strength, Bottom: T/F strength, Left: P/J strength
    const axes = [
      { label: scores.I >= scores.E ? `내향 I ${scores.I}%` : `외향 E ${scores.E}%`, val: Math.max(scores.I, scores.E), angle: -Math.PI / 2, color: '#2f67bd', tx: cx, ty: 18, anchor: 'middle' },
      { label: scores.N >= scores.S ? `직관 N ${scores.N}%` : `감각 S ${scores.S}%`, val: Math.max(scores.N, scores.S), angle: 0, color: '#f97316', tx: cx + maxR + 12, ty: cy + 4, anchor: 'start' },
      { label: scores.T >= scores.F ? `사고 T ${scores.T}%` : `감정 F ${scores.F}%`, val: Math.max(scores.T, scores.F), angle: Math.PI / 2, color: '#8b5cf6', tx: cx, ty: cy + maxR + 22, anchor: 'middle' },
      { label: scores.P >= scores.J ? `인식 P ${scores.P}%` : `판단 J ${scores.J}%`, val: Math.max(scores.P, scores.J), angle: Math.PI, color: '#10a66a', tx: cx - maxR - 12, ty: cy + 4, anchor: 'end' }
    ];

    const ringPts = (ratio) =>
      axes
        .map((a) => `${(cx + maxR * ratio * Math.cos(a.angle)).toFixed(1)},${(cy + maxR * ratio * Math.sin(a.angle)).toFixed(1)}`)
        .join(' ');

    const dataPts = axes
      .map((a) => {
        const r = maxR * (0.28 + (a.val / 100) * 0.72);
        return {
          x: cx + r * Math.cos(a.angle),
          y: cy + r * Math.sin(a.angle),
          color: a.color
        };
      });

    const polyStr = dataPts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

    return `
      <svg viewBox="0 0 260 192" class="radar-svg" role="img" aria-label="4축 성향 강도 인포그래픽 차트">
        <polygon points="${ringPts(1)}" fill="#f8f9ff" stroke="#dfe4f7" stroke-width="1.2"/>
        <polygon points="${ringPts(0.66)}" fill="none" stroke="#e8ecf9" stroke-width="1" stroke-dasharray="3 3"/>
        <polygon points="${ringPts(0.33)}" fill="none" stroke="#eef1fb" stroke-width="1"/>
        <line x1="${cx}" y1="${cy - maxR}" x2="${cx}" y2="${cy + maxR}" stroke="#e3e7f7" stroke-width="1"/>
        <line x1="${cx - maxR}" y1="${cy}" x2="${cx + maxR}" y2="${cy}" stroke="#e3e7f7" stroke-width="1"/>
        <polygon points="${polyStr}" fill="rgba(113, 100, 221, 0.22)" stroke="#7164dd" stroke-width="2.4" stroke-linejoin="round"/>
        ${dataPts.map((p) => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.5" fill="${p.color}" stroke="#ffffff" stroke-width="1.8"/>`).join('')}
        ${axes
          .map(
            (a) => `<text x="${a.tx}" y="${a.ty}" text-anchor="${a.anchor}" font-size="10.5" font-weight="800" fill="${a.color}">${a.label}</text>`
          )
          .join('')}
      </svg>
    `;
  }

  // Infographic Rarity Donut SVG
  function createRarityDonutSvg(totalStr, rank) {
    const num = Math.max(0.5, Math.min(25, parseFloat(totalStr) || 5));
    const r = 34;
    const circ = 2 * Math.PI * r;
    const dash = ((num / 100) * circ).toFixed(1);
    const visualDash = Math.max(18, Number(dash)).toFixed(1);
    return `
      <svg viewBox="0 0 92 92" class="rarity-donut-svg" aria-hidden="true">
        <circle cx="46" cy="46" r="${r}" fill="none" stroke="#e8ecf8" stroke-width="9"/>
        <circle cx="46" cy="46" r="${r}" fill="none" stroke="#7e61ff" stroke-width="9"
          stroke-dasharray="${visualDash} ${circ.toFixed(1)}"
          stroke-linecap="round" transform="rotate(-90 46 46)"/>
        <text x="46" y="44" text-anchor="middle" font-size="14" font-weight="900" fill="#5143ba">${totalStr}</text>
        <text x="46" y="58" text-anchor="middle" font-size="9.5" font-weight="700" fill="#7d808e">전체 ${rank}위</text>
      </svg>
    `;
  }

  return {
    getQuestionGraphic,
    createRadarSvg,
    createRarityDonutSvg
  };
})();
