// ============================================================
// additive_interaction — 12/1 정량적 연구방법론 p.15·p.17 (가산적 설계와 상호작용)
// 시간축(초): 0–1.5 빈 그래프(가로: 단어 빈도, 세로: 반응 시간) → 1.5–3.5 p.15 위 표의 명사 선 →
//   3.5–5.5 동사 선(600→750) + 빈도 효과 150/150 → 5.5–7.5 "평행 = 가산적" →
//   7.5–9.5 동사 선이 700→1050 으로 바뀜(p.15 아래 표) → 9.5–11.5 150 vs 350 "상호작용" →
//   11.5–14 주의: 그래프 모양은 힌트, 유의한지는 추론통계로 (p.17)
// 수치는 슬라이드 p.15 의 두 표 그대로(ms).
// ============================================================
window.ANIMS = window.ANIMS || {};
ANIMS["additive_interaction"] = {
  title: "가산적 변화 vs 상호작용 — 단어 빈도 × 품사 14초",
  desc: "p.15 의 두 표를 그래프로 옮겼다. 위 표는 빈도 효과가 명사·동사 모두 150ms 라서 두 선이 '''평행'''(가산적). 아래 표는 동사에서만 350ms 로 커져서 기울기가 달라진다('''[[상호작용]]'''). 정말 유의한지는 [[추론통계]]로 판정한다(p.17).",
  duration: 14,
  build: function () {
    var C = {
      a: "#1d65b3", aL: "#dbe8f7", b: "#2e9e4f", bL: "#dff3e4",
      c: "#e09a40", cL: "#fdeec2", n: "#3b2f4a", nL: "#efe9f6",
      r: "#d6465f", rL: "#fbe0e5", muted: "#777"
    };
    function box(x, y, w, h, fill, stroke, extra) {
      return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"' + (extra || "") + '/>';
    }
    function txt(x, y, s, size, fill, extra) {
      return '<text x="' + x + '" y="' + y + '" font-size="' + (size || 13) + '" fill="' + (fill || "#222") + '" text-anchor="middle"' + (extra || "") + '>' + s + '</text>';
    }
    function show(from, to, dur) {
      return '<animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;' + (from / dur).toFixed(4) + ';' + (from / dur + 0.02).toFixed(4) + ';' + (to / dur).toFixed(4) + ';' + Math.min(1, to / dur + 0.02).toFixed(4) + ';1" dur="' + dur + 's" fill="freeze"/>';
    }
    function on(from, dur) {
      return '<animate attributeName="opacity" values="0;0;1;1" keyTimes="0;' + (from / dur).toFixed(4) + ';' + (from / dur + 0.02).toFixed(4) + ';1" dur="' + dur + 's" fill="freeze"/>';
    }
    var D = 14;
    var B = ' font-weight="700"';

    // ---- 그래프 좌표: 반응 시간 400–1100ms → y ----
    var X0 = 80, XA = 170, XB = 400, X1 = 470, YT = 60, YB = 300;
    function Y(ms) { return (YB - (ms - 400) * (YB - YT) / 700).toFixed(1); }

    var s = '<svg viewBox="0 0 760 364" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="가산적 변화와 상호작용 그래프 애니메이션">';
    s += '<defs><marker id="ai_arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#555"/></marker></defs>';

    // ---- 단계 자막 ----
    var caps = [
      [0, 1.5, "가로축 = 단어 빈도(고빈도·저빈도), 세로축 = 반응 시간"],
      [1.5, 3.5, "명사: 고빈도 500ms → 저빈도 650ms (빈도 효과 150ms)"],
      [3.5, 5.5, "동사: 고빈도 600ms → 저빈도 750ms (빈도 효과 역시 150ms)"],
      [5.5, 7.5, "변화폭이 같다 → 두 선이 평행 → 가산적 변화 (두 변인이 독립적으로 작용)"],
      [7.5, 9.5, "이번엔 p.15 아래 표: 동사가 700ms → 1050ms 로 바뀐다"],
      [9.5, 11.5, "빈도 효과가 명사 150ms · 동사 350ms → 한 변인의 효과가 다른 변인에 따라 달라짐"]
    ];
    caps.forEach(function (c) {
      s += '<g opacity="0">' + txt(380, 26, c[2], 14, "#222", B) + show(c[0], c[1], D) + '</g>';
    });
    s += '<g opacity="0">' + txt(380, 26, "상호작용 (interaction): 두 변인은 독립적이지 않다", 15, C.r, B) + on(11.5, D) + '</g>';

    // ---- 축 ----
    s += '<line x1="' + X0 + '" y1="' + YB + '" x2="' + (X1 + 10) + '" y2="' + YB + '" stroke="#555" stroke-width="2" marker-end="url(#ai_arrow)"/>';
    s += '<line x1="' + X0 + '" y1="' + YB + '" x2="' + X0 + '" y2="' + (YT - 10) + '" stroke="#555" stroke-width="2" marker-end="url(#ai_arrow)"/>';
    [500, 700, 900, 1100].forEach(function (ms) {
      s += '<line x1="' + X0 + '" y1="' + Y(ms) + '" x2="' + X1 + '" y2="' + Y(ms) + '" stroke="#e4e4e4" stroke-width="1"/>';
      s += '<text x="' + (X0 - 6) + '" y="' + (+Y(ms) + 4) + '" font-size="11" fill="#777" text-anchor="end">' + ms + '</text>';
    });
    s += '<text x="26" y="180" font-size="12" fill="#555" text-anchor="middle" transform="rotate(-90 26 180)">반응 시간 (ms)</text>';
    s += txt(XA, 320, "고빈도", 13, "#333", B) + txt(XB, 320, "저빈도", 13, "#333", B);
    s += txt((XA + XB) / 2, 337, "단어 빈도", 12, C.muted);

    // ---- 명사 선 (1.5s~) ----
    s += '<g opacity="0"><line x1="' + XA + '" y1="' + Y(500) + '" x2="' + XB + '" y2="' + Y(650) + '" stroke="' + C.a + '" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="' + XA + '" cy="' + Y(500) + '" r="6" fill="' + C.a + '"/><circle cx="' + XB + '" cy="' + Y(650) + '" r="6" fill="' + C.a + '"/>' +
      '<text x="' + (XA - 12) + '" y="' + (+Y(500) + 18) + '" font-size="11" fill="' + C.a + '" text-anchor="middle">500</text>' +
      '<text x="' + (XB + 30) + '" y="' + (+Y(650) + 4) + '" font-size="11" fill="' + C.a + '" text-anchor="middle">650</text>' +
      '<text x="' + (XB + 46) + '" y="' + (+Y(650) + 20) + '" font-size="12" fill="' + C.a + '" text-anchor="middle"' + B + '>명사</text>' +
      on(1.5, D) + '</g>';

    // ---- 동사 선 (3.5s~), 7.5–9.5 에 저빈도 끝점이 750 → 1050 ----
    var y600 = Y(600), y700 = Y(700), y750 = Y(750), y1050 = Y(1050);
    var kt = "0;" + (7.5 / D).toFixed(4) + ";" + (9.5 / D).toFixed(4) + ";1";
    s += '<g opacity="0">' +
      '<line x1="' + XA + '" y1="' + y600 + '" x2="' + XB + '" y2="' + y750 + '" stroke="' + C.c + '" stroke-width="4" stroke-linecap="round">' +
      '<animate attributeName="y1" values="' + y600 + ';' + y600 + ';' + y700 + ';' + y700 + '" keyTimes="' + kt + '" dur="' + D + 's" fill="freeze"/>' +
      '<animate attributeName="y2" values="' + y750 + ';' + y750 + ';' + y1050 + ';' + y1050 + '" keyTimes="' + kt + '" dur="' + D + 's" fill="freeze"/></line>' +
      '<circle cx="' + XA + '" cy="' + y600 + '" r="6" fill="' + C.c + '">' +
      '<animate attributeName="cy" values="' + y600 + ';' + y600 + ';' + y700 + ';' + y700 + '" keyTimes="' + kt + '" dur="' + D + 's" fill="freeze"/></circle>' +
      '<circle cx="' + XB + '" cy="' + y750 + '" r="6" fill="' + C.c + '">' +
      '<animate attributeName="cy" values="' + y750 + ';' + y750 + ';' + y1050 + ';' + y1050 + '" keyTimes="' + kt + '" dur="' + D + 's" fill="freeze"/></circle>' +
      on(3.5, D) + '</g>';
    s += '<g opacity="0"><text x="' + (XA - 12) + '" y="' + (+y600 - 10) + '" font-size="11" fill="' + C.c + '" text-anchor="middle">600</text>' + show(3.5, 7.5, D) + '</g>';
    s += '<g opacity="0"><text x="' + (XA - 12) + '" y="' + (+y700 - 10) + '" font-size="11" fill="' + C.c + '" text-anchor="middle">700</text>' + on(9.5, D) + '</g>';
    s += '<g opacity="0"><text x="' + (XB + 30) + '" y="' + (+y750 + 4) + '" font-size="11" fill="' + C.c + '" text-anchor="middle">750</text>' +
      '<text x="' + (XB + 46) + '" y="' + (+y750 - 12) + '" font-size="12" fill="' + C.c + '" text-anchor="middle"' + B + '>동사</text>' + show(3.5, 7.5, D) + '</g>';
    s += '<g opacity="0"><text x="' + (XB + 34) + '" y="' + (+y1050 + 4) + '" font-size="11" fill="' + C.c + '" text-anchor="middle">1050</text>' +
      '<text x="' + (XB + 46) + '" y="' + (+y1050 + 20) + '" font-size="12" fill="' + C.c + '" text-anchor="middle"' + B + '>동사</text>' + on(9.5, D) + '</g>';

    // ---- 오른쪽 패널: 빈도 효과(저빈도 − 고빈도) ----
    var PX = 520, PW = 220;
    s += box(PX, 70, PW, 200, "#fafafa", "#bbb");
    s += txt(PX + PW / 2, 94, "빈도 효과 = 저빈도 − 고빈도", 13, C.n, B);
    s += '<g opacity="0">' + txt(PX + PW / 2, 128, "명사: 650 − 500 = 150ms", 13, C.a, B) + on(1.5, D) + '</g>';
    s += '<g opacity="0">' + txt(PX + PW / 2, 158, "동사: 750 − 600 = 150ms", 13, C.c, B) + show(3.5, 7.5, D) + '</g>';
    s += '<g opacity="0">' + txt(PX + PW / 2, 158, "동사: 1050 − 700 = 350ms", 13, C.c, B) + on(9.5, D) + '</g>';
    s += '<g opacity="0">' + box(PX + 20, 182, PW - 40, 70, "#cdefd2", "#1d6b2a") +
      txt(PX + PW / 2, 210, "같다 → 평행", 14, "#1d6b2a", B) + txt(PX + PW / 2, 234, "가산적 변화", 14, "#1d6b2a", B) + show(5.5, 7.5, D) + '</g>';
    s += '<g opacity="0">' + box(PX + 20, 182, PW - 40, 70, C.rL, C.r) +
      txt(PX + PW / 2, 210, "다르다 → 기울기 차이", 14, "#a52f2f", B) + txt(PX + PW / 2, 234, "상호작용", 14, "#a52f2f", B) + on(9.5, D) + '</g>';
    s += '<g opacity="0">' + txt(PX + PW / 2, 158, "(동사 고빈도도 700ms 로)", 11, C.muted) + show(7.5, 9.5, D) + '</g>';

    // ---- 마지막: p.17 주의 ----
    s += '<g opacity="0">' + box(PX - 10, 282, PW + 20, 46, "#fdeec2", "#8a6000") +
      txt(PX + PW / 2, 301, "그래프 모양은 힌트일 뿐", 12, "#8a6000", B) + txt(PX + PW / 2, 318, "유의한지는 추론통계로 판정 (p.17)", 12, "#8a6000") + on(11.5, D) + '</g>';

    // ---- 요점 ----
    s += txt(380, 358, "가산적 설계: 요인을 하나씩 더하면서, 효과가 그대로 더해지는지(가산적) 맞물리는지(상호작용) 본다", 12, C.muted);
    s += '</svg>';
    return s;
  }
};
