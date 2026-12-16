/* OFFCLOCK Tools — 수익화 슬롯 렌더러
 * <div data-slot="prompt-pack" data-kind="product"></div> 처럼 두면
 * config.js에 URL이 채워졌을 때만 해당 박스가 나타납니다. */
(function () {
  'use strict';
  var cfg = window.OFFCLOCK_CONFIG || { products: {}, affiliates: {} };
  var nodes = document.querySelectorAll('[data-slot]');
  Array.prototype.forEach.call(nodes, function (node) {
    var key = node.getAttribute('data-slot');
    var kind = node.getAttribute('data-kind') || 'affiliate';
    var item = kind === 'product' ? (cfg.products || {})[key] : (cfg.affiliates || {})[key];
    if (!item || !item.url) { node.hidden = true; return; }
    node.hidden = false;
    node.classList.add('cta-box');
    while (node.firstChild) node.removeChild(node.firstChild);

    var tag = document.createElement('div');
    tag.className = 't';
    tag.textContent = kind === 'product' ? 'OFFCLOCK' : (item.badge || '제휴 링크');
    node.appendChild(tag);

    var title = document.createElement('p');
    title.style.color = 'var(--ink)';
    title.style.fontWeight = '700';
    title.textContent = item.name || key;
    node.appendChild(title);

    if (item.desc) {
      var desc = document.createElement('p');
      desc.textContent = item.desc;
      node.appendChild(desc);
    }

    var a = document.createElement('a');
    a.className = 'btn';
    a.href = item.url;
    a.target = '_blank';
    a.rel = 'noopener sponsored';
    a.textContent = item.cta || '보기';
    node.appendChild(a);

    if (kind !== 'product') {
      var disclosure = document.createElement('p');
      disclosure.style.fontSize = '11px';
      disclosure.style.color = 'var(--dim)';
      disclosure.style.marginTop = '8px';
      disclosure.textContent = item.badge || '이 링크는 제휴 링크이며, 구매 시 일정 수수료를 받을 수 있습니다.';
      node.appendChild(disclosure);
    }
  });
})();
