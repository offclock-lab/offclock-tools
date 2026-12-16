/* OFFCLOCK Tools — shared calculation helpers (2026년 기준)
 * 모든 결과는 참고용 추정치이며, 실제 금액과 다를 수 있습니다. */
(function () {
  'use strict';

  var RATES = {
    year: 2026,
    npsEmployee: 0.0475,          // 국민연금 근로자 (총 9.5%)
    npsMinBase: 410000,            // 기준소득월액 하한 (2026.7~2027.6)
    npsMaxBase: 6590000,           // 기준소득월액 상한 (2026.7~2027.6)
    healthEmployee: 0.03595,       // 건강보험 근로자 (총 7.19%)
    healthMaxEmployee: 4591740,    // 월 보험료 상한(합산 9,183,480의 절반)
    ltcRate: 0.1314,               // 장기요양 = 건강보험료 × 13.14%
    employmentEmployee: 0.009,     // 고용보험 실업급여 근로자 0.9%
    minimumWage: 10320,            // 2026년 최저임금 (시간급)
    minimumWageMonthly: 2156880    // 주 40시간 · 월 209시간 기준
  };

  function el(id) { return document.getElementById(id); }

  function num(id, fallback) {
    var node = typeof id === 'string' ? el(id) : id;
    if (!node) return fallback || 0;
    var raw = String(node.value == null ? '' : node.value).replace(/[^0-9.\-]/g, '');
    var v = parseFloat(raw);
    return isFinite(v) ? v : (fallback || 0);
  }

  function floor10(n) { return Math.floor(n / 10) * 10; }

  function won(n) {
    if (!isFinite(n)) return '—';
    return Math.round(n).toLocaleString('ko-KR') + '원';
  }

  function wonShort(n) {
    if (!isFinite(n)) return '—';
    var a = Math.abs(n);
    if (a >= 100000000) {
      var eok = Math.floor(n / 100000000);
      var man = Math.round((n - eok * 100000000) / 10000);
      return eok.toLocaleString('ko-KR') + '억' + (man ? ' ' + man.toLocaleString('ko-KR') + '만' : '') + '원';
    }
    if (a >= 10000) {
      return Math.round(n / 10000).toLocaleString('ko-KR') + '만원';
    }
    return won(n);
  }

  function numFmt(n, digits) {
    if (!isFinite(n)) return '—';
    var d = digits == null ? 1 : digits;
    return Number(n).toLocaleString('ko-KR', { maximumFractionDigits: d });
  }

  function pct(n, digits) {
    if (!isFinite(n)) return '—';
    return numFmt(n, digits == null ? 1 : digits) + '%';
  }

  /* ---------- 2026 소득세 ---------- */
  function earnedIncomeDeduction(gross) {
    if (gross <= 5000000) return gross * 0.70;
    if (gross <= 15000000) return 3500000 + (gross - 5000000) * 0.40;
    if (gross <= 45000000) return 7500000 + (gross - 15000000) * 0.15;
    if (gross <= 100000000) return 12000000 + (gross - 45000000) * 0.05;
    return Math.min(20000000, 14750000 + (gross - 100000000) * 0.02);
  }

  function progressiveTax(base) {
    if (base <= 0) return 0;
    var b = [
      [14000000, 0.06, 0],
      [50000000, 0.15, 1260000],
      [88000000, 0.24, 5760000],
      [150000000, 0.35, 15440000],
      [300000000, 0.38, 19940000],
      [500000000, 0.40, 25940000],
      [1000000000, 0.42, 35940000],
      [Infinity, 0.45, 65940000]
    ];
    for (var i = 0; i < b.length; i++) {
      if (base <= b[i][0]) return Math.max(0, base * b[i][1] - b[i][2]);
    }
    return 0;
  }

  function earnedTaxCreditLimit(gross) {
    if (gross <= 33000000) return 740000;
    if (gross <= 70000000) return Math.max(660000, 740000 - (gross - 33000000) * 0.008);
    if (gross <= 120000000) return Math.max(500000, 660000 - (gross - 70000000) * 0.5);
    return Math.max(200000, 500000 - (gross - 120000000) * 0.5);
  }

  /**
   * 연봉 실수령액 간이 추정.
   * - 2026년 4대보험 근로자 부담분 (국민연금 상·하한, 건강보험 상한 반영)
   * - 근로소득공제 + 기본공제(1인 150만) + 4대보험료 소득공제
   * - 기본세율 + 근로소득세액공제 + 지방소득세 10%
   * - 자녀·연금계좌·의료비·신용카드 등 추가 공제는 미반영 (보수적 추정)
   */
  function takeHome(opts) {
    var gross = Math.max(0, opts.grossAnnual || 0);
    var nontaxMonthly = Math.max(0, opts.nontaxableMonthly || 0);
    var dependents = Math.max(1, Math.round(opts.dependents || 1));

    var nontaxAnnual = Math.min(gross, nontaxMonthly * 12);
    var taxableAnnual = Math.max(0, gross - nontaxAnnual);
    var monthlyTaxable = taxableAnnual / 12;

    var npsBase = Math.min(Math.max(monthlyTaxable, RATES.npsMinBase), RATES.npsMaxBase);
    var npsM = floor10(npsBase * RATES.npsEmployee);
    var healthM = floor10(Math.min(monthlyTaxable * RATES.healthEmployee, RATES.healthMaxEmployee));
    var ltcM = floor10(healthM * RATES.ltcRate);
    var empM = floor10(monthlyTaxable * RATES.employmentEmployee);
    var insuranceM = npsM + healthM + ltcM + empM;
    var insuranceA = insuranceM * 12;

    var earnedDed = earnedIncomeDeduction(taxableAnnual);
    var earnedIncome = taxableAnnual - earnedDed;
    var basicDed = 1500000 * dependents;
    var taxBase = Math.max(0, earnedIncome - basicDed - insuranceA);

    var computedTax = progressiveTax(taxBase);
    var creditRaw = computedTax <= 1300000
      ? computedTax * 0.55
      : 715000 + (computedTax - 1300000) * 0.30;
    var credit = Math.min(creditRaw, earnedTaxCreditLimit(taxableAnnual));
    var incomeTax = Math.max(0, computedTax - credit);
    var localTax = incomeTax * 0.10;
    var annualTax = incomeTax + localTax;
    var netAnnual = gross - insuranceA - annualTax;

    return {
      grossAnnual: gross,
      taxableAnnual: taxableAnnual,
      nontaxAnnual: nontaxAnnual,
      insuranceMonthly: insuranceM,
      insuranceAnnual: insuranceA,
      npsM: npsM, healthM: healthM, ltcM: ltcM, empM: empM,
      earnedDed: earnedDed,
      earnedIncome: earnedIncome,
      basicDed: basicDed,
      taxBase: taxBase,
      computedTax: computedTax,
      taxCredit: credit,
      incomeTax: incomeTax,
      localTax: localTax,
      annualTax: annualTax,
      netAnnual: netAnnual,
      netMonthly: netAnnual / 12,
      grossMonthly: gross / 12,
      totalDeduction: gross - netAnnual
    };
  }

  /* ---------- 유틸 ---------- */
  function bind(ids, fn) {
    ids.forEach(function (id) {
      var node = typeof id === 'string' ? el(id) : id;
      if (!node) return;
      node.addEventListener('input', fn);
      node.addEventListener('change', fn);
    });
    fn();
  }

  function setText(id, text) {
    var node = el(id);
    if (node) node.textContent = text;
  }

  function clamp(n, lo, hi) { return Math.min(hi, Math.max(lo, n)); }

  function toDate(id) {
    var node = el(id);
    if (!node || !node.value) return null;
    var parts = node.value.split('-');
    if (parts.length !== 3) return null;
    var d = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
    return isNaN(d.getTime()) ? null : d;
  }

  function diffDays(a, b) {
    var A = new Date(a.getFullYear(), a.getMonth(), a.getDate());
    var B = new Date(b.getFullYear(), b.getMonth(), b.getDate());
    return Math.round((B - A) / 86400000);
  }

  function addMonths(date, months) {
    var d = new Date(date.getFullYear(), date.getMonth(), 1);
    d.setMonth(d.getMonth() + months);
    var last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    d.setDate(Math.min(date.getDate(), last));
    return d;
  }

  window.OC = {
    RATES: RATES, el: el, num: num, won: won, wonShort: wonShort, numFmt: numFmt, pct: pct,
    takeHome: takeHome, progressiveTax: progressiveTax, earnedIncomeDeduction: earnedIncomeDeduction,
    bind: bind, setText: setText, clamp: clamp, toDate: toDate, diffDays: diffDays, addMonths: addMonths
  };
})();
