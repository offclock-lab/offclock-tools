/* OFFCLOCK Tools — 수익화 슬롯 설정
 *
 * URL이 비어 있으면 해당 슬롯은 화면에 나타나지 않습니다.
 * 계정·상품이 개설되어 URL이 생기면 그때 아래 문자열만 채우면 됩니다.
 * ⚠ 제휴 링크를 넣을 때는 페이지에 이미 붙어 있는 "제휴 고지" 문구를 지우지 마세요.
 */
window.OFFCLOCK_CONFIG = {
  updated: "2026-12-17",
  /* OFFCLOCK 공식 채널 (슬롯 외에 푸터·허브 페이지에서도 안내) */
  links: {
    blog: "https://offclock-lab.blogspot.com/"
  },
  products: {
    "payroll-2027": {
      name: "2027 인건비 대응 급여 키트",
      desc: "웹 계산기 + 엑셀 급여대장(5시트) + 근로기준법 제48조② 기재사항 급여명세서 A4 + 15쪽 가이드 PDF. 19,000원(정가 29,000원, 얼리버드 2027-01-15까지). 세팅 대행 99,000원, 세팅+1월 검산 149,000원.",
      cta: "크몽에서 구매하기 · 19,000원",
      url: "https://kmong.com/gig/934007",
      /* 크몽 심사 승인 전에는 gig 페이지가 404라서, status가 "pending"인 동안에는
         pendingUrl(메일 안내)로 버튼을 걸고 안내 문구를 함께 보여 줍니다.
         승인되면 아래 status 줄을 지우거나 "live"로 바꾸면 크몽 구매 버튼으로 바뀝니다. */
      status: "pending",
      pendingCta: "출시 안내 받기 (이메일)",
      pendingUrl: "mailto:moneycho84@gmail.com?subject=%5B2027%20%EA%B8%89%EC%97%AC%20%ED%82%A4%ED%8A%B8%5D%20%EA%B5%AC%EB%A7%A4%C2%B7%EC%95%88%EB%82%B4%20%EC%9A%94%EC%B2%AD",
      pendingNote: "크몽 서비스 심사 제출 완료(#934007) — 승인이 끝나면 이 버튼이 크몽 구매 페이지로 연결됩니다. 그전에 구매·견적 문의는 메일로 주세요.",
      profileUrl: "https://kmong.com/@OFFCLOCKSTUDIO"
    },
    "ai-act-kit": {
      name: "AI기본법 대응 스타터 킷",
      desc: "문서 8종(이용약관 고지 조항·화면 고지 문구·매장 게시·결과물 표시 가이드·내부 사용규정·고영향 AI 사전검토서·서약서·대장 작성 가이드) + 인벤토리·자기진단 엑셀 + 이미지 표시 스크립트 + 가이드 14쪽. 39,000원(정가 59,000원, 얼리버드 2027-01-22까지). 세팅 대행 199,000원, 세팅+임직원 교육 자료 299,000원.",
      cta: "크몽에서 구매하기 · 39,000원",
      url: "https://kmong.com/gig/934067",
      status: "pending", /* 승인되면 이 줄을 지우면 됩니다(payroll-2027과 동일) */
      pendingCta: "출시 안내 받기 (이메일)",
      pendingUrl: "mailto:moneycho84@gmail.com?subject=%5BAI%EA%B8%B0%EB%B3%B8%EB%B2%95%20%ED%82%A4%ED%8A%B8%5D%20%EA%B5%AC%EB%A7%A4%C2%B7%EC%95%88%EB%82%B4%20%EC%9A%94%EC%B2%AD",
      pendingNote: "크몽 서비스 심사 제출 완료(#934067) — 승인이 끝나면 이 버튼이 크몽 구매 페이지로 연결됩니다. 그전에 구매·견적 문의는 메일로 주세요.",
      profileUrl: "https://kmong.com/@OFFCLOCKSTUDIO"
    },
    "gov-grant-2027": {
      name: "2027 지원사업·사업계획서 키트",
      desc: "매칭트래커 엑셀 8시트(39개 사업 자격 자동판정·서류 177건·일정 D-day·PSST 자가채점) + PSST 사업계획서 템플릿 DOCX·MD + 가이드 PDF 20쪽 + AI 프롬프트 14개 + 검증 리포트. 12,000원(정가 19,000원, 얼리버드 37% 할인, 2027-01-31까지). 세팅 대행 79,000원, 세팅+1페이지 요약 149,000원.",
      cta: "크몽에서 구매하기 · 12,000원",
      url: "https://kmong.com/gig/934423",
      status: "pending",
      pendingCta: "출시 안내 받기 (이메일)",
      pendingUrl: "mailto:moneycho84@gmail.com?subject=%5B2027%20%EC%A7%80%EC%9B%90%EC%82%AC%EC%97%85%20%ED%82%A4%ED%8A%B8%5D%20%EA%B5%AC%EB%A7%A4%C2%B7%EC%95%88%EB%82%B4%20%EC%9A%94%EC%B2%AD",
      pendingNote: "크몽 서비스 심사 제출 완료(#934423) — 승인이 끝나면 이 버튼이 크몽 구매 페이지로 연결됩니다. 그전에 구매·견적 문의는 메일로 주세요.",
      profileUrl: "https://kmong.com/@OFFCLOCKSTUDIO"
    },
    "cost-diet-kit": {
      name: "2027 현금영수증·고정비 다이어트 키트",
      desc: "고정비·구독비 점검기(142개 업종·가산세 계산) + 엑셀 5시트(수식 512개) + 가이드 PDF 10쪽 + 제도 팩트체크 16항목 + 검증 리포트. 12,000원(정가 19,000원, 얼리버드 37% 할인, 2027-01-31까지). 고정비 감사 대행 99,000원, 감사+현금영수증 세팅 149,000원.",
      cta: "크몽에서 구매하기 · 12,000원",
      url: "", /* 2026-12-18 01:10 크몽 심사 제출 예정 — 서비스 ID 발급 후 채우세요 */
      status: "pending",
      pendingCta: "출시 안내 받기 (이메일)",
      pendingUrl: "mailto:moneycho84@gmail.com?subject=%5B2027%20%ED%98%84%EA%B8%88%EC%98%81%EC%88%98%EC%A6%9D%C2%B7%EA%B3%A0%EC%A0%95%EB%B9%84%20%ED%82%A4%ED%8A%B8%5D%20%EA%B5%AC%EB%A7%A4%C2%B7%EC%95%88%EB%82%B4%20%EC%9A%94%EC%B2%AD",
      pendingNote: "크몽 서비스 심사 제출 예정(2026-12-18 01:10) — 승인이 끝나면 이 버튼이 크몽 구매 페이지로 연결됩니다. 그전에 구매·견적 문의는 메일로 주세요.",
      profileUrl: "https://kmong.com/@OFFCLOCKSTUDIO"
    },
    "tax-kit-2026": {
      name: "2026 연말정산 × 프리랜서 2.2% 키트",
      desc: "연말정산·프리랜서 시뮬레이터(HTML) + 엑셀 7시트(수식 165개 검증) + 가이드 PDF 14쪽 + 팩트체크. 정가 19,900원(얼리 12,900원).",
      cta: "출시 안내 받기 (이메일)",
      url: "",
      status: "pending",
      pendingCta: "출시 안내 받기 (이메일)",
      pendingUrl: "mailto:moneycho84@gmail.com?subject=%5B2026%20%EC%97%B0%EB%A7%90%EC%A0%95%EC%82%B0%20%ED%82%A4%ED%8A%B8%5D%20%EA%B5%AC%EB%A7%A4%C2%B7%EC%95%88%EB%82%B4%20%EC%9A%94%EC%B2%AD",
      pendingNote: "판매 등록 준비 중입니다 — 승인이 끝나면 이 버튼이 구매 페이지로 연결됩니다. 그전에 구매·문의는 메일로 주세요.",
      profileUrl: "https://kmong.com/@OFFCLOCKSTUDIO"
    }
  },
  /* 제휴 채널 — 2026-12-17 팩트체크(projects/side-hustle/reports/korea-cpa-affiliate-factcheck.md)
     개인(비사업자) 가입·3.3% 원천징수 정산이 가능한 곳만 올렸습니다.
     url이 비어 있으면 슬롯이 자동으로 숨겨집니다.
     ⚠ 제휴 링크를 넣을 때 badge(대가성 문구)와 슬롯 하단 고지를 지우지 마세요. */
  affiliates: {
    /* 1순위: 애드픽(오드엠) — 크몽 파트너스·인프런·예스24 캠페인을 한 계정으로 */
    "kmong": {
      name: "크몽 자료·전자책",
      desc: "계산 결과를 서류·자료로 정리해야 할 때, 크몽에서 바로 받아 쓸 수 있는 실무 자료가 있습니다.",
      cta: "크몽에서 보기",
      url: "", /* TODO 애드픽 로그인 → 쇼핑/광고메이트에서 크몽 상품 링크 변환 후 입력 */
      badge: "제휴 링크 · 이 링크를 통해 구매하면 애드픽으로부터 수수료를 받습니다"
    },
    /* 2순위: 인프런 마케팅 파트너스 — 최대 15%, 월말 집계·익월 지급 */
    "inflearn": {
      name: "인프런 강의",
      desc: "엑셀 자동화·AI 활용·재테크 강의로 계산 결과를 실제 업무에 붙일 수 있습니다.",
      cta: "강의 보기",
      url: "https://inf.run/sHnBP", /* 2026-12-17 발급 — '업무가 100배 빨라지는 엑셀 데이터 활용과 분석'(엑셀여신) */
      badge: "제휴 링크 · 이 링크를 통해 수강하면 인프런으로부터 수수료를 받습니다"
    },
    /* 3순위(첫 입금 실험용): 텐핑 — 최소 인출 5,000원, B2B CPA */
    "tenping": {
      name: "사장님용 채용·업무 서비스",
      desc: "직원을 뽑거나 업무를 맡길 때 쓰는 서비스입니다. 가입·신청 시 수수료가 발생합니다.",
      cta: "보기",
      url: "", /* TODO 텐핑 가입 후 캠페인 소문링크 입력 */
      badge: "제휴 링크 · 이 링크를 통해 가입·신청하면 텐핑으로부터 수수료를 받습니다"
    },
    /* 4순위(물량): 쿠팡 파트너스 — 3%, 누적 15만원 판매 후 최종 승인 */
    "coupang": {
      name: "관련 도서·준비물",
      desc: "세무·노무·엑셀 실무서와 업무 준비물을 쿠팡에서 찾아볼 수 있습니다.",
      cta: "쿠팡에서 보기",
      url: "", /* TODO 쿠팡 파트너스 가입 후 링크 입력 */
      badge: "제휴 링크 · 이 링크를 통해 구매하면 쿠팡 파트너스로부터 수수료를 받습니다"
    },
    "systeme": {
      name: "systeme.io",
      desc: "랜딩·이메일·퍼널을 한 곳에서. 평생 60% 리커링 제휴.",
      cta: "무료로 시작하기",
      url: "", /* 승인 후 제휴 링크 입력 */
      badge: "제휴 링크 · 링크를 통해 가입하면 일정 수수료를 받습니다"
    },
    "canva": {
      name: "Canva Pro",
      desc: "카드뉴스·썸네일을 빠르게. 업무용 템플릿이 많습니다.",
      cta: "요금 보기",
      url: "",
      badge: "제휴 링크 · 링크를 통해 가입하면 일정 수수료를 받습니다"
    },
    "adpick": {
      name: "국내 제휴(애드픽)",
      desc: "교보문고·크몽 등 국내 40여 개 브랜드를 소개하고 수수료를 받는 곳.",
      cta: "둘러보기",
      url: "", /* 가입 후 내 초대 링크 또는 아예 다른 슬롯으로 교체 */
      badge: "제휴 링크 · 링크를 통해 가입하면 일정 수수료를 받습니다"
    }
  }
};
