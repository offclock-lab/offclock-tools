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
    blog: "https://offclock-lab.blogspot.com/",
    freeSample: "https://drive.google.com/file/d/1zu6Kf0uFKmROnE8sCrkOwYSw4UO9QE6x/view?usp=sharing",
    store: "https://moneycho.gumroad.com/"
  },
  products: {
    "prompt-pack": {
      name: "무료 샘플 PDF · 직장인 AI 프롬프트 5선",
      desc: "The Office AI Prompt Pack 60선 중 5개를 무료 샘플 PDF로 먼저 보여드립니다. 전체 상품은 OFFCLOCK Gumroad 스토어에 있습니다.",
      cta: "무료 샘플 PDF 보기",
      url: "https://drive.google.com/file/d/1zu6Kf0uFKmROnE8sCrkOwYSw4UO9QE6x/view?usp=sharing"
    },
    "payroll-2027": {
      name: "2027 인건비 대응 급여 키트",
      desc: "급여 계산기 + 엑셀 급여대장 + 급여명세서 + 15쪽 가이드(19,000원 예정). 판매 페이지 URL이 생기면 여기 한 줄만 채우면 이 버튼이 나타납니다.",
      cta: "정식 키트 보기",
      url: "" /* 크몽·스토어 판매 링크 입력 자리 */
    },
    "ai-act-kit": {
      name: "AI기본법 대응 스타터 킷",
      desc: "문서 8종 + 인벤토리·자기진단 엑셀 + 이미지 표시 스크립트 + 가이드 14쪽(39,000원 예정). 판매 페이지 URL이 생기면 여기 한 줄만 채우면 됩니다.",
      cta: "정식 키트 보기",
      url: "" /* 크몽·스토어 판매 링크 입력 자리 */
    },
    "tracker": {
      name: "OFFCLOCK Gumroad 스토어",
      desc: "직장인 AI 프롬프트 60선 · 부업 수익·세금 트래커 등 OFFCLOCK의 디지털 상품을 모아 둔 스토어.",
      cta: "Gumroad 스토어 보기",
      url: "https://moneycho.gumroad.com/"
    }
  },
  affiliates: {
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
