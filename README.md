# Track B — OFFCLOCK Tools (무료 계산기·비교 허브)

무료 정적 사이트. 계산기·진단 도구 13종이 **실제로 작동**하며, 제휴·상품 링크를 넣을 수 있는 슬롯이 준비되어 있습니다.

## 페이지

| 페이지 | 키워드 타깃 | 내용 |
|---|---|---|
| `index.html` | OFFCLOCK Tools · 직장인 계산기 | 허브 + 광고·제휴 고지 |
| `effective-hourly.html` | 실효시급 계산기 | 통근·추가근무·준비시간 포함 실효시급(세전·세후) |
| `takehome.html` | 2026 연봉 실수령액 계산기 | 4대보험(2026)·근로소득세·지방소득세·근로소득세액공제 |
| `severance.html` | 퇴직금 계산기 | 최근 3개월 평균임금·재직일수·1년 미만 안내 |
| `side-hustle-profit.html` | 부업 순이익·실효시급 계산기 | 수수료·결제비·원천징수·고정비·손익분기 |
| `ai-roi.html` | AI 도입 ROI 계산기 | 절감 시간·도구 비용·활용률·12개월 ROI·손익분기 |
| `minimum-wage.html` | 2026 최저임금 월급 계산기 | 시간급 10,320원·주휴수당·주별 월급/연봉 |
| `payroll-2027.html` | 2027 인건비·최저임금 계산기 | 2027 요율(10,700원·국민연금 10%)·실지급액·사업주 총인건비·2026↔2027 비교 |
| `ai-act-kit.html` | AI기본법 자가진단 체크리스트 | 5문항 판정·고지/표시/고영향 의무·과태료·계도기간 |
| `gov-grant-2027.html` | 2027 정부지원사업 39선 자격 매칭 진단기 | 39개 사업 가능·확인·불가·제외 판정(업력·매출·소상공인·소공인·나이·상시인원·지역·추가요건)·분야 필터·근거·필요 서류 |
| `cash-receipt-2027.html` | 2027 현금영수증 144업종·고정비 진단기 | 별표 3의3 142개 항목 검색(국세청 표기 144개)·구독 인벤토리 누수 계산·미발급 가산세 시뮬레이터 |
| `yearend-tax-2026.html` | 2026 귀속 연말정산 미리보기 계산기 | 총급여·카드·연금저축·월세·기부·표준세액공제 비교·예상 환급액 |
| `freelance-22.html` | 프리랜서 원천징수 3.3% → 2.2% 계산기 | 2027 지급분 2.2%·원천징수 차이·5월 종합소득세 정산 변화 |
| `freelance-hometown-2027.html` | 2027 원천징수 2.2% · 고향사랑 44% 간편 계산기 | 탭 1: 지급액별 2.2% vs 3.3% 소득세·지방소득세(각 10원 미만 버림)·실수령액 비교, 예외 4종. 탭 2: 2026 고향사랑기부금 세액공제(10만 100%·10~20만 44%·20만 초과 16.5%·특별재난 33%)·답례품 30% 한도 |
| `about.html` / `privacy.html` / `disclosure.html` | — | 운영 원칙 · 개인정보 처리방침 · 제휴·광고 고지 |

## 로컬 미리보기

```bash
cd projects/side-hustle/new-tracks/track-b-calculator-hub
python3 -m http.server 8000
# 브라우저: http://localhost:8000
```

## 라이브 배포 (완료 · 2026-12-16)

- **라이브 URL: https://offclock-lab.github.io/offclock-tools/** (GitHub Pages, `offclock-lab/offclock-tools`, main / root, HTTPS)
- 이 폴더가 원본이며, 배포용 사본은 `../_deploy/offclock-tools-repo/` → GitHub Contents API로 커밋 (`../_deploy/DEPLOYMENT.md`).
- 반영한 실제 링크: `assets/config.js` — 유료 키트 슬롯은 크몽 상품 페이지로 연결하고, 문의·채널은 https://litt.ly/offclock 로 안내합니다. 제휴 슬롯은 승인 전까지 빈 URL(자동 숨김).
- 허브 `index.html`의 "OFFCLOCK 채널" 카드와 전 페이지 푸터에 블로그·SNS·문의·채널 링크를 둡니다.
- `sitemap.xml`·`robots.txt`는 `https://offclock-lab.github.io/offclock-tools/` 기준으로 생성됨.
- **2026-12-17 추가**: `payroll-2027.html`(2027 인건비·최저임금 계산기), `ai-act-kit.html`(AI기본법 자가진단) 배포. 허브 카드 8종·전 페이지 nav·sitemap(12 URL)·llms.txt 반영. 검증 스크립트 `_build/test_new_tools.py`(로컬)·`_build/test_live_new.py`(라이브).
- **2026-12-17 추가 2**: `gov-grant-2027.html`(2027 지원사업 39선 자격 매칭), `cash-receipt-2027.html`(2027 현금영수증 144업종·고정비 진단) 배포. 허브 카드 10종·전 페이지 nav(10항목)·sitemap(14 URL)·llms.txt 반영. `assets/config.js`에 `gov-grant-2027`(#934423)·`cost-diet-kit`(07-b2b-cost-diet-kit, 2026-12-18 01:10 크몽 심사 제출 예정) 슬롯을 `status:"pending"`으로 추가. 빌드: `_build/build_gov_grant.py`·`_build/build_cash_receipt.py`(05·07 상품 데이터에서 생성). 검증: `_build/test_gov_grant.py`(20 시나리오 1,570검사)·`_build/verify_cash_receipt.py`(55/55)·`_build/test_new_pages_local.py`·`_build/test_live_pages.py`.

## 배포 방법 (참고 · 무료, 계정 로그인만 필요)

1. **Cloudflare Pages** — 대시보드 → Workers & Pages → Create → Pages → "Upload assets" → `_deploy/offclock-tools-site.zip` 업로드 (또는 폴더 `track-b-calculator-hub` 통째로 드래그, `_build` 제외). 배포 주소 예: `https://offclock-tools.pages.dev`.
2. **GitHub Pages** — 새 저장소 → zip 내용 업로드 → Settings → Pages → Deploy from branch(main / root).
3. 도메인(선택): Cloudflare Registrar `.com` 약 $11.17/년(약 1.6만 원) → Custom domain 연결.
4. 배포 주소가 정해지면 `python3 _build/make_sitemap.py https://내주소` → `sitemap.xml` 생성 → Search Console·네이버 서치어드바이저에 제출, `robots.txt`의 Sitemap 줄도 채우기.

> 배포는 **공개 게시물**이므로 운영자 승인 후 진행합니다. 계정 로그인은 제가 대신 할 수 없습니다.

## 수익화 슬롯 설정

`assets/config.js`의 URL이 비어 있으면 슬롯은 **화면에 나타나지 않습니다**. 상품·제휴 계정이 생기면 URL만 채우면 됩니다.

```js
products: {
  "payroll-2027": { url: "https://..." },
  "ai-act-kit":   { url: "https://..." }
},
affiliates: {
  "kmong": { url: "https://..." },
  ...
}
```

- 페이지에는 `<div data-slot="payroll-2027" data-kind="product"></div>` 형태로 자리만 잡혀 있음 (`assets/slots.js`가 렌더).
- 제휴 링크를 넣으면 링크 옆에 자동으로 `제휴 링크 · …수수료를 받습니다` 문구가 붙습니다. **`disclosure.html`의 고지문은 지우지 마세요**(공정위 추천·보증 심사지침).
- 우선순위: ① OFFCLOCK 유료 키트(크몽) ② 국내 애드픽(다음 주 목요일 지급·5만 포인트·3.3% 원천징수) ③ 인프런 마케팅 파트너스.
- **정산 현실**: 대부분 30일 내 현금은 어렵고, 30일 목표는 `클릭 100 · 제휴 가입 5 · 문의 3`입니다. 자세한 비교는 `../research/new-business-ideas.md`.

## 검증

```bash
cd _build
LD_LIBRARY_PATH=/workspace/.pw-libs/usr/lib/x86_64-linux-gnu \
PLAYWRIGHT_BROWSERS_PATH=/workspace/.pw-browsers TMPDIR=/workspace/tmp \
python3 test_site.py
```

- 10개 페이지 JS 오류 0, 링크 파일 존재, 6종 계산기 결과값(연봉 4,000만 월 실수령 2,912,423원 / 퇴직금 1,500만 원 / 최저임금 40h 2,156,880원 / 부업 기본 222,200원 등) 확인.
- 스크린샷: `_build/screens/` (데스크톱 10장 + 모바일 2장).

## 30일 유입 계획 (이것이 진짜 병목)

| 단계 | 할 일 | 목표 |
|---|---|---|
| D1~D3 | 배포, Google Search Console·네이버 서치어드바이저 소유확인, sitemap 제출 | 색인 요청 8페이지 |
| D4~D10 | 네이버 블로그·스레드·인스타에 "실효시급 계산해 보니" 카드뉴스 3편 — 계산기 링크 연결 | 방문 200 |
| D7~D14 | (승인 후) 소액 광고 10만 원 — '실효시급'·'연봉 실수령액' 키워드 7~14일 | 클릭 150~300 |
| D15~D30 | 반응 좋은 계산기 1개에 후속 콘텐츠(FAQ·사례) 추가, 제휴 링크 1~2개 삽입 | 클릭 100 · 가입/문의 5 |

## 주의
- 세금·퇴직금 수치는 **참고용 추정**입니다. 페이지마다 면책 문구가 있습니다.
- 2026년 기준값(국민연금 9.5%·건강보험 7.19%·최저임금 10,320원)은 `assets/calc.js` 상단 `RATES`에 모여 있습니다. 2027년 값이 나오면 여기와 각 페이지 표만 고치면 됩니다.
- 계산은 전부 브라우저에서 실행되며 입력값을 서버로 보내지 않습니다.
