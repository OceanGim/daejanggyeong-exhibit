/* 민주대장경 목업 — 예시(placeholder) 데이터
 * 모양은 공개용 번들(assets/data_verified.js)과 같게 맞춤.
 * 이름·사진·발언 원문은 전부 예시 자리입니다. 실제 값은 신전대협 리서치가 1차 출처로 확인한 것만 넣습니다.
 * 정당별 칸 수: 탄핵소추안 공동발의자 보도 기준 161/12/4/1/1/1 (총 180).
 */
window.DJ_PLACEHOLDER = (function () {
  const parties = [["더불어민주당", 161], ["조국혁신당", 12], ["진보당", 4], ["기본소득당", 1], ["사회민주당", 1], ["무소속", 1]];
  const cosponsors = [];
  parties.forEach(([p, c]) => {
    for (let i = 0; i < c; i++) {
      const n = cosponsors.length + 1;
      cosponsors.push({ id: "M" + String(n).padStart(3, "0"), name: "의원 " + String(n).padStart(3, "0"), party: p, district: "지역구 자리", photo: null, role: "공동발의자", sample: true });
    }
  });

  // 발언 카드: online_exhibition_analysis.json card_schema 와 같은 키 + member_id, period
  const statements = [];
  cosponsors.slice(0, 12).forEach((m, i) => {
    statements.push({ id: "P" + i + "a", member_id: m.id, period: "2024-12", speaker: m.name, date: null, venue: null, quote: null, primary_source: null, press_sources: [], verification: "unverified", sample: true });
    if (i % 3 !== 2) statements.push({ id: "P" + i + "b", member_id: m.id, period: "2026-12", speaker: m.name, date: null, venue: null, quote: null, primary_source: null, press_sources: [], verification: "unverified", sample: true });
  });

  // 특별 전시: 대통령 발언 자리 (날짜·매체는 보도 기준 메타데이터, 원문은 확보 전)
  const president = {
    title: "대통령 발언",
    timeline: [
      { date: "2026.12.04", label: "대통령 X 게시글 (보도 기준)" },
      { date: "2026.12.09", label: "대법원장 탄핵소추안 발의" },
      { date: "2026.12.10", label: "본회의 가결 (보도 기준)" }
    ],
    items: [
      { id: "S01", date: "2026.12.04", venue: "X(옛 트위터) 게시글", quote: null, note: "언론 보도로만 확인 · X 원문 URL과 캡처 확보 후 게재", primary_source: null, verification: "press_confirmed" },
      { id: "S-past-1", date: "20__.__.__", venue: "[국회·공식 SNS·연설 원문]", quote: null, note: "과거 '고유 권한' 관련 발언 자리", primary_source: null, verification: "unverified" },
      { id: "S-past-2", date: "20__.__.__", venue: "[국회·공식 SNS·연설 원문]", quote: null, note: "과거 탄핵·권한 관련 발언 자리", primary_source: null, verification: "unverified" }
    ]
  };

  return { parties, cosponsors, statements, president };
})();
