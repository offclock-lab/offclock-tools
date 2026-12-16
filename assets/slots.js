/* OFFCLOCK Tools — 수익화 슬롯 렌더러
 * <div data-slot="prompt-pack" data-kind="product"></div> 처럼 두면
 * config.js에 URL이 채워졌을 때만 해당 박스가 나타납니다.
 *
 * 2026-12-17 확장(제휴 파이프라인):
 *  - data-title / data-desc / data-cta 로 페이지마다 다른 문구를 쓸 수 있습니다.
 *    (설정 파일은 채널 1개당 URL 1줄만 관리하고, 문구는 페이지가 결정)
 *  - 제휴 슬롯이 하나라도 화면에 나오면 본문 맨 위에 대가성 고지를 자동 삽입합니다.
 *    (공정거래위원회 「추천·보증 등에 관한 표시·광고 심사지침」: 제목 또는 첫 부분에 명확히 표시)
 *  - 대가성 문구는 '명확한 내용'이어야 합니다. "수수료를 받을 수 있음" 같은 조건부 표현은 불충분.
 */
(function () {
  'use strict';
  var cfg = window.OFFCLOCK_CONFIG || { products: {}, affiliates: {} };
  var nodes = document.querySelectorAll('[data-slot]');
  var affiliateShown = 0;

  Array.prototype.forEach.call(nodes, function (node) {
    var key = node.getAttribute('data-slot');
    var kind = node.getAttribute('data-kind') || 'affiliate';
    var item = kind === 'product' ? (cfg.products || {})[key] : (cfg.affiliates || {})[key];
    /* status:"pending" 상품은 아직 판매 페이지가 없을 수 있어 pendingUrl(안내·문의)로
       버튼을 걸고 안내 문구를 함께 보여 줍니다. 승인 후 status를 지우면 cta·url로 바뀝니다. */
    var pending = !!(item && item.status === 'pending' && item.pendingUrl);
    var link = item ? (pending ? item.pendingUrl : item.url) : '';
    /* urlByPage: 같은 슬롯이라도 페이지별로 다른 제휴 링크를 쓸 수 있습니다(예: kmong → gov-grant-2027은 사업계획서 상품).
       빈 문자열이면 그 페이지에서는 슬롯을 숨깁니다. */
    if (!pending && item && item.urlByPage) {
      var pageKey = (location.pathname.split('/').pop() || 'index').replace(/\.html$/, '');
      if (Object.prototype.hasOwnProperty.call(item.urlByPage, pageKey)) link = item.urlByPage[pageKey];
    }
    if (!item || !link) { node.hidden = true; return; }
    node.hidden = false;
    node.classList.add('cta-box');
    while (node.firstChild) node.removeChild(node.firstChild);

    function pick(attr, fallback) {
      var v = node.getAttribute(attr);
      return v ? v : fallback;
    }

    var tag = document.createElement('div');
    tag.className = 't';
    tag.textContent = kind === 'product' ? 'OFFCLOCK' : (item.badge ? '제휴 링크' : '제휴 링크');
    node.appendChild(tag);

    var title = document.createElement('p');
    title.style.color = 'var(--ink)';
    title.style.fontWeight = '700';
    title.textContent = pick('data-title', item.name || key);
    node.appendChild(title);

    var descText = pick('data-desc', item.desc);
    if (descText) {
      var desc = document.createElement('p');
      desc.textContent = descText;
      node.appendChild(desc);
    }

    var a = document.createElement('a');
    a.className = 'btn';
    a.href = link;
    if (link.indexOf('mailto:') !== 0) a.target = '_blank';
    a.rel = kind === 'product' ? 'noopener' : 'noopener sponsored';
    a.textContent = pick('data-cta', (pending ? item.pendingCta : item.cta) || item.cta || '보기');
    node.appendChild(a);

    if (pending && item.pendingNote) {
      var note = document.createElement('p');
      note.style.fontSize = '12px';
      note.style.color = 'var(--dim)';
      note.style.marginTop = '10px';
      note.textContent = item.pendingNote;
      node.appendChild(note);
    }

    if (pending && item.profileUrl) {
      var prof = document.createElement('a');
      prof.href = item.profileUrl;
      prof.target = '_blank';
      prof.rel = 'noopener';
      prof.style.display = 'inline-block';
      prof.style.marginTop = '8px';
      prof.style.fontSize = '12px';
      prof.style.color = 'var(--muted)';
      prof.style.textDecoration = 'underline';
      prof.textContent = '크몽 프로필 보기';
      node.appendChild(prof);
    }

    if (kind !== 'product') {
      affiliateShown++;
      var disclosure = document.createElement('p');
      disclosure.style.fontSize = '11px';
      disclosure.style.color = 'var(--dim)';
      disclosure.style.marginTop = '8px';
      disclosure.textContent = item.badge || '이 링크는 제휴 링크이며, 링크를 통한 구매·가입 시 제휴사로부터 수수료를 받습니다.';
      node.appendChild(disclosure);
    }
  });

  /* 제휴 슬롯이 노출된 페이지에만 대가성 고지를 맨 위에 붙입니다. */
  if (affiliateShown > 0 && !document.getElementById('affiliate-notice')) {
    var main = document.querySelector('main');
    if (main) {
      var bar = document.createElement('div');
      bar.id = 'affiliate-notice';
      bar.setAttribute('style', 'padding:10px 18px;font-size:12px;line-height:1.5;color:var(--muted);border-bottom:1px solid var(--line);background:rgba(200,255,0,.04)');
      bar.innerHTML = '<b style="color:var(--lime)">제휴 링크 포함</b> · 이 페이지의 일부 링크를 통해 구매·가입하면 애드픽 등 제휴사로부터 수수료를 받습니다. 계산 결과·정렬에는 영향을 주지 않습니다. <a href="disclosure.html" style="color:var(--muted);text-decoration:underline">자세히</a>';
      main.insertBefore(bar, main.firstChild);
    }
  }
})();
