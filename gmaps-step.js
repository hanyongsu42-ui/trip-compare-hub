/* =========================================================================
   여행 웹 허브 공용 — 구간별 구글 지도 길찾기 (② 스텝퍼형 UI + 지역별 보정)
   china.html · japan.html · sea.html · korea.html 이 함께 쓴다.

   - 번호(✈, ①, ② …) 스텝퍼를 누르면 아래 카드가 그 구간(출발 → 도착)으로 바뀌고
     「🗺️ 구글 지도로 길찾기」(구간 1개: origin/destination, waypoints 없음) +
     「📍 도착지 보기」(search 핀) 버튼이 붙는다.
   - 지역별 travelmode (2026-12-25 구글 지도 웹 실측):
       cn   중국 본토 — 도보(w)만 walking, 나머지 driving (지하철·버스 경로 없음)
       intl 일본·동남아·대만·괌·사이판·홍콩·마카오 — 택시·차량(t) driving, 도보(w) walking, 나머지 transit
       kr   국내 — 전부 transit (자동차·도보 길찾기 없음)
   - 스타일은 이 파일이 <style id="gmaps-step-css"> 로 한 번만 넣는다.
   ========================================================================= */
(function () {
  'use strict';

  var CSS = [
    '/* 1) 구간 스텝퍼 */',
    '.gs{max-width:100%;margin:12px 0 4px}',
    '.gs-day{margin:0 0 2px;color:#7c6749;font-size:11.5px;font-weight:700}',
    '.gs-row{display:flex;align-items:flex-start;margin-bottom:8px;padding:3px 1px 0;overflow-x:auto;overflow-y:hidden;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch;scrollbar-width:thin;scrollbar-color:#e3d7c1 transparent}',
    '.gs-row::-webkit-scrollbar{height:4px}',
    '.gs-row::-webkit-scrollbar-thumb{border-radius:9px;background:#e3d7c1}',
    '/* 스팟이 7곳이라 한 줄에 다 안 들어가면 옆으로 밀 수 있게 조금 넓히고, 오른쪽 끝을 부드럽게 흐리게 */',
    '.gs-row[data-n="7"] .gs-node{min-width:62px}',
    '.gs-row.is-scroll{-webkit-mask-image:linear-gradient(to right,#000 calc(100% - 22px),transparent);mask-image:linear-gradient(to right,#000 calc(100% - 22px),transparent)}',
    '.gs-row.is-scroll.at-end{-webkit-mask-image:none;mask-image:none}',
    '.gs-node{position:relative;display:flex;flex:1 1 0;flex-direction:column;align-items:center;justify-content:flex-start;min-width:58px;min-height:62px;margin:0;padding:4px 1px 0;border:0;border-radius:10px;background:none;box-shadow:none;color:#4e5a61;font:inherit;text-align:center;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}',
    '.gs-node::before{content:"";position:absolute;top:17px;right:50%;width:100%;height:2px;background:#e3d7c1}',
    '.gs-node:first-child::before{display:none}',
    '.gs-node i{position:relative;z-index:1;display:grid;flex:none;place-items:center;width:28px;height:28px;border-radius:50%;background:#f3d9cb;box-shadow:0 0 0 3px #fffdf8;color:#7d3820;font-size:14px;font-style:normal;font-weight:700;line-height:1}',
    '.gs-node b{display:-webkit-box;max-width:100%;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;margin-top:5px;font-size:11.5px;font-weight:600;line-height:1.3;word-break:keep-all;overflow-wrap:normal;line-break:strict}',
    '.gs-start{cursor:default}',
    '.gs-start i{background:#46525c;color:#fffdf8;font-size:12px}',
    '/* 고른 구간: 도착 번호 + 그 앞 연결선 + 출발지 테두리 */',
    '.gs-node[aria-selected="true"] i{background:#c2603f;color:#fffdf8}',
    '.gs-node[aria-selected="true"] b{color:#1c252c;font-weight:800}',
    '.gs-node[aria-selected="true"]::before{top:16px;height:4px;background:#c2603f}',
    '.gs-node.is-from i{box-shadow:0 0 0 2px #fffdf8,0 0 0 4px #c2603f}',
    '.gs-node.is-from b{color:#1c252c}',
    '.gs-node:focus-visible{outline:3px solid #e0a13a;outline-offset:1px}',
    '/* 고른 구간 카드 */',
    '.gs-panel{padding:12px;border:1px solid #e3d7c1;border-radius:14px;background:#faf5ea}',
    '.gs-panel[hidden]{display:none}',
    '.gs-leg{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px 10px;margin:0 0 10px;color:#1c252c;font-size:15px;line-height:1.35;word-break:keep-all;overflow-wrap:anywhere}',
    '.gs-leg em{flex:none;padding:3px 9px;border-radius:999px;background:#f3d9cb;color:#7d3820;font-size:12.5px;font-style:normal;font-weight:700}',
    '.gs-go{display:flex;gap:8px}',
    '.gs-go .gm-btn{flex:1 1 auto;width:auto;min-width:0;min-height:48px;font-size:15px}',
    '.gs-pin{display:flex;flex:none;align-items:center;justify-content:center;min-height:48px;box-sizing:border-box;padding:0 12px;border:1px solid #e3d7c1;border-radius:12px;background:#fffdf8;color:#1c252c;font-size:13px;font-weight:700;text-decoration:none;white-space:nowrap}',
    '.gs-pin:hover,.gs-pin:focus-visible{border-color:#c2603f}',
    '/* 2) 선택: 위쪽 지도에서 고른 구간만 진하게 */',
    '.routemap.is-leg .rm-l,.routemap.is-leg .rm-a{opacity:.3}',
    '.routemap.is-leg .rm-l.is-on{opacity:1;stroke-width:3.2}',
    '.routemap.is-leg .rm-a.is-on{opacity:1}',
    '.course-map.is-leg .map-leg{opacity:.28}',
    '.course-map.is-leg .map-leg.is-on{opacity:1;stroke-width:3.4}'
  ].join('\n');

  if (!document.getElementById('gmaps-step-css')) {
    var styleEl = document.createElement('style');
    styleEl.id = 'gmaps-step-css';
    styleEl.textContent = CSS;
    (document.head || document.documentElement).appendChild(styleEl);
  }

  var esc = function (s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  };

  /* -----------------------------------------------------------------------
     긴 장소명 줄바꿈 보정 — 390px에서 "홍차오공 / 항"처럼 한 글자만 떨어지지 않게
     실제 글자 폭을 재서 두 줄이 가장 균형 잡히는 지점에 <wbr>를 하나 넣는다.
     한 줄에 들어가면 아무것도 넣지 않는다(넓은 화면에서는 그대로 한 줄).
     ----------------------------------------------------------------------- */
  var measureCtx = null;
  var measureText = function (text, font) {
    if (!measureCtx) measureCtx = document.createElement('canvas').getContext('2d');
    measureCtx.font = font;
    return measureCtx.measureText(text).width;
  };
  var fontAt = function (b, sizePx) {
    var cs = window.getComputedStyle(b);
    return (cs.fontStyle || 'normal') + ' ' + (cs.fontWeight || '600') + ' ' + sizePx + 'px ' + cs.fontFamily;
  };
  var splitName = function (name, avail, b) {
    var baseSize = b.dataset.gsSize || parseFloat(window.getComputedStyle(b).fontSize) || 11.5;
    b.dataset.gsSize = String(baseSize);
    var chars = Array.from(name);
    var fallback = null;
    for (var step = 0; step <= 3; step++) {
      var scale = 1 - step * 0.05;                       // 11.5 → 11.5·10.9·10.35·9.8px
      var font = fontAt(b, (baseSize * scale).toFixed(2));
      var whole = measureText(name, font);
      // 한 줄에 들어가면 그대로(축소는 0.95까지, 실제 렌더 오차를 감안해 2px 여유를 둔다)
      if (whole <= avail + 0.5 && (step === 0 || whole <= avail - 2)) return { one: true, scale: scale };
      var best = null;
      for (var k = 1; k < chars.length; k++) {
        var rawL = chars.slice(0, k).join('');
        var rawR = chars.slice(k).join('');
        var l = rawL.replace(/\s+$/, '');
        var r = rawR.replace(/^\s+/, '');
        if (!l || !r) continue;
        var wl = measureText(l, font);
        var wr = measureText(r, font);
        var over = Math.max(0, wl - avail) + Math.max(0, wr - avail);
        var natural = /\s/.test(rawL.slice(-1)) || rawL.slice(-1) === '·' || rawR.charAt(0) === '(';
        var ll = Array.from(l).length, rl = Array.from(r).length;
        var cost = over * 100 + Math.abs(wl - wr) + (wl < wr ? 0.5 : 0); // 비기면 첫 줄이 조금 더 긴 쪽
        if (!natural) cost += 2000;                                     // 낱말 중간 분할은 자연스러운 곳이 없을 때만
        if (ll < 2 || rl < 2) cost += 6000;                             // 한 글자만 남는 줄 금지
        if (over > 0) cost += 20000;
        if (!best || cost < best.cost) best = { cost: cost, l: l, r: r, over: over, natural: natural, scale: scale };
      }
      if (!best) return { one: true, scale: 1 };
      if (best.over === 0 && best.natural) return best;                 // 띄어쓰기·가운뎃점·괄호에서 깔끔하게 2줄
      if (!fallback) fallback = best;                                   // 아니면 글자가 가장 큰 첫 후보
    }
    return fallback;
  };
  var fitName = function (b) {
    if (b.dataset.gsName == null) b.dataset.gsName = b.textContent;
    var name = b.dataset.gsName;
    var node = b.parentElement;
    var avail = node.clientWidth - 2;                    // .gs-node 좌우 padding 1px씩
    if (!avail || avail < 24) return;                    // 숨겨진 상세 시트면 건너뜀
    b.style.fontSize = '';
    var split = splitName(name, avail, b);
    if (!split || split.one) {
      if (b.textContent !== name) b.textContent = name;
      b.style.fontSize = split && split.scale < 1 ? (parseFloat(b.dataset.gsSize) * split.scale).toFixed(2) + 'px' : '';
      return;
    }
    b.innerHTML = esc(split.l) + '<wbr>' + esc(split.r);
    b.style.fontSize = split.scale < 1 ? (parseFloat(b.dataset.gsSize) * split.scale).toFixed(2) + 'px' : '';
  };
  var syncRow = function (row) {
    var more = row.scrollWidth > row.clientWidth + 1;
    row.classList.toggle('is-scroll', more);
    row.classList.toggle('at-end', more && row.scrollLeft + row.clientWidth >= row.scrollWidth - 2);
  };
  var fitAll = function (scope) {
    var blocks = (scope || document).querySelectorAll('.gs');
    for (var i = 0; i < blocks.length; i++) {
      if (blocks[i].offsetParent === null) continue;
      var names = blocks[i].querySelectorAll('.gs-node b');
      for (var j = 0; j < names.length; j++) fitName(names[j]);
      var rows = blocks[i].querySelectorAll('.gs-row');
      for (var r = 0; r < rows.length; r++) syncRow(rows[r]);
    }
  };
  document.addEventListener('scroll', function (event) {
    var row = event.target;
    if (row && row.classList && row.classList.contains('gs-row')) syncRow(row);
  }, true);
  var fitQueued = 0;
  var scheduleFit = function () {
    if (fitQueued) return;
    var run = function () { fitQueued = 0; fitAll(); };
    if (typeof window.requestAnimationFrame === 'function') {
      fitQueued = window.requestAnimationFrame(run);
    } else {
      fitQueued = setTimeout(run, 16);
    }
  };
  var resizeTimer = 0;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { fitAll(); }, 120);
  });

  /* -----------------------------------------------------------------------
     구글 지도 구간별 길찾기: 한 번에 한 구간(출발 1곳 → 도착 1곳)만 연다.
     경유지(waypoints)는 쓰지 않는다.
     ----------------------------------------------------------------------- */
  var GmapsCourse = {
    MODE: { s: '지하철', t: '택시', w: '도보', h: '고속철', r: '전철', b: '버스', c: '케이블카', f: '배', a: '공항철도' },
    TRAVEL_NAME: { transit: '대중교통', driving: '자동차', walking: '도보' },
    // 지역 규칙: 구글 지도가 실제로 답을 주는 이동수단만 쓴다(2026-12-25 실측)
    REGION: {
      intl: { // 일본·동남아·대만·괌·사이판·홍콩·마카오
        travel: function (code) { return ({ t: 'driving', w: 'walking' })[code] || 'transit'; },
        note: '고른 구간만 구글 지도 새 탭으로 열려요 · 무료'
      },
      cn: { // 중국 본토: 대중교통 경로가 없음
        travel: function (code) { return code === 'w' ? 'walking' : 'driving'; },
        note: '중국 본토는 구글 지도에 지하철·버스 경로가 없어 자동차 경로로 열려요. 실제 이동은 고덕지도(Amap)로 확인하세요.'
      },
      kr: { // 국내: 자동차·도보 길찾기가 아직 없음
        travel: function () { return 'transit'; },
        note: '국내는 구글 지도에 자동차·도보 길찾기가 아직 없어 대중교통으로 열려요 · 새 탭 · 무료'
      }
    },
    time: function (m) {
      var h = Math.floor(m / 60);
      return [h && h + '시간', (m % 60 || !h) && (m % 60) + '분'].filter(Boolean).join(' ');
    },
    // 기존 point()와 같음: 정수 좌표 → 소수점 3자리, 좌표가 없으면 이름 + 도시명 검색어
    point: function (name, latRaw, lngRaw, cityName) {
      var lat = Number(latRaw) / 1000;
      var lng = Number(lngRaw) / 1000;
      if (Number.isFinite(lat) && Number.isFinite(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180 && (lat !== 0 || lng !== 0)) {
        return lat.toFixed(3) + ',' + lng.toFixed(3);
      }
      return (String(name || '').trim() + ', ' + String(cityName || '').trim()).replace(/^, |, $/g, '');
    },
    // from이 비면 origin을 빼고, 구글 지도가 현재 위치를 출발지로 쓴다(국내 둘째 날 "숙소 → 첫 장소")
    dirURL: function (from, to, travel) {
      return 'https://www.google.com/maps/dir/?' + ['api=1', from && 'origin=' + encodeURIComponent(from),
        'destination=' + encodeURIComponent(to), 'travelmode=' + travel, 'hl=ko'].filter(Boolean).join('&');
    },
    placeURL: function (at) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(at); },
    // route: [[이름, 위도*1000, 경도*1000, 다음 구간 분, 수단], ...] → 하루짜리 코스 1개
    fromRoute: function (route, cityName) {
      var self = this;
      return [{
        stops: (route || []).map(function (s, i) {
          return {
            mark: i || '✈', name: s[0], at: self.point(s[0], s[1], s[2], cityName),
            min: i ? route[i - 1][3] : 0, way: i ? self.MODE[route[i - 1][4]] || '이동' : '', mode: i ? route[i - 1][4] : ''
          };
        })
      }];
    },
    // days → 구간 목록. 각 날의 첫 장소는 출발점이고, 나머지 장소마다 "앞 장소 → 이 장소" 구간이 1개
    legs: function (days, region) {
      var rule = this.REGION[region] || this.REGION.intl;
      var self = this;
      var out = [];
      days.forEach(function (day, d) {
        day.stops.forEach(function (to, i) {
          if (!i) return;
          var from = day.stops[i - 1];
          var travel = rule.travel(to.mode);
          out.push({ d: d, i: i, from: from, to: to, travel: travel, dir: self.dirURL(from.at, to.at, travel), place: self.placeURL(to.at) });
        });
      });
      return out;
    },
    stepsHTML: function (days, opts) {
      opts = opts || {};
      var region = opts.region || 'intl';
      var title = opts.title || '';
      var uid = opts.uid || 'gs';
      var legs = this.legs(days, region);
      if (!legs.length) return '';
      var rule = this.REGION[region] || this.REGION.intl;
      var self = this;
      var info = function (g) { return g.to.way + (g.to.min ? ' ' + self.time(g.to.min) : ''); };
      var rows = days.map(function (day, d) {
        var head = day.label ? '<p class="gs-day" aria-hidden="true">' + esc(day.label) + '</p>' : '';
        var nodes = day.stops.map(function (s, i) {
          var face = '<i>' + esc(s.mark) + '</i><b>' + esc(s.name) + '</b>';
          if (!i) return '<span class="gs-node gs-start' + (d ? '' : ' is-from') + '" aria-hidden="true">' + face + '</span>';
          var n = 0;
          for (var q = 0; q < legs.length; q++) {
            if (legs[q].d === d && legs[q].i === i) { n = q; break; }
          }
          var label = (day.label ? day.label + ' ' : '') + legs[n].from.name + '에서 ' + s.name + ', ' + info(legs[n]);
          return '<button type="button" class="gs-node" role="tab" id="' + uid + '-t' + n + '" aria-controls="' + uid + '-p' + n + '" aria-selected="' + (!n) + '" tabindex="' + (n ? -1 : 0) + '" data-gm-leg="' + n + '" data-gm-day="' + d + '" data-gm-i="' + i + '" aria-label="' + esc(label) + '">' + face + '</button>';
        }).join('');
        return head + '<div class="gs-row" role="presentation" data-n="' + day.stops.length + '">' + nodes + '</div>';
      }).join('');
      var panels = legs.map(function (g, n) {
        return '<div class="gs-panel" role="tabpanel" id="' + uid + '-p' + n + '" aria-labelledby="' + uid + '-t' + n + '"' + (n ? ' hidden' : '') + '>\n' +
          '<p class="gs-leg"><span><b>' + esc(g.from.name) + (g.from.at ? '' : '(현재 위치)') + '</b> → <b>' + esc(g.to.name) + '</b></span><em>' + esc(info(g)) + '</em></p>\n' +
          '<div class="gs-go"><a class="gm-btn" data-gmaps="leg" href="' + esc(g.dir) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(g.from.name + '에서 ' + g.to.name + '까지 구글 지도 ' + self.TRAVEL_NAME[g.travel] + ' 길찾기, 새 탭') + '">🗺️ 구글 지도로 길찾기</a>' +
          '<a class="gs-pin" data-gmaps="place" href="' + esc(g.place) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(g.to.name + ' 위치를 구글 지도에서 보기, 새 탭') + '">📍 도착지 보기</a></div>\n' +
          '</div>';
      }).join('');
      scheduleFit();
      return '<div class="gm-wrap gs"><div role="tablist" aria-label="' + esc(title) + ' 구간 고르기">' + rows + '</div>' + panels + '<p class="gm-note">' + esc(rule.note) + '</p></div>';
    },
    // 기존 호출부와 같은 이름. 셋째 인자가 이동수단에서 지역 코드('cn'·'intl'·'kr')로 바뀐다
    buttonHTML: function (route, cityName, region) {
      if (!route || route.length < 2) return '';
      return this.stepsHTML(this.fromRoute(route, cityName), { region: region, title: cityName + ' 추천 코스' });
    },
    pick: function (tab) {
      var root = tab.closest('.gs');
      if (!root) return;
      Array.prototype.forEach.call(root.querySelectorAll('[role="tab"]'), function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
      Array.prototype.forEach.call(root.querySelectorAll('.is-from'), function (n) { n.classList.remove('is-from'); });
      if (tab.previousElementSibling) tab.previousElementSibling.classList.add('is-from');
      // 가로로 넘치는 줄(스팟 7곳 도시)에서는 고른 번호가 가운데로 오게 부드럽게 스크롤
      var row = tab.parentElement;
      if (row && row.scrollWidth > row.clientWidth + 1) {
        var rr = row.getBoundingClientRect();
        var tr = tab.getBoundingClientRect();
        var left = row.scrollLeft + (tr.left - rr.left) - (row.clientWidth - tr.width) / 2;
        left = Math.max(0, Math.min(left, row.scrollWidth - row.clientWidth));
        if (row.scrollTo) { try { row.scrollTo({ left: left, behavior: 'smooth' }); } catch (e) { row.scrollLeft = left; } }
        else row.scrollLeft = left;
        syncRow(row);
      }
      this.paintMap(root);
    },
    // 선택 기능: 바로 위 지도에서 고른 구간의 선·화살표만 진하게
    paintMap: function (root) {
      var map = root && root.previousElementSibling;
      var tab = root && root.querySelector('[role="tab"][aria-selected="true"]');
      if (!tab || !map || !map.matches) return;
      if (map.matches('.routemap')) {
        map.classList.add('is-leg');
        ['.rm-l', '.rm-a'].forEach(function (sel) {
          Array.prototype.forEach.call(map.querySelectorAll(sel), function (el, i) {
            el.classList.toggle('is-on', i === Number(tab.dataset.gmLeg));
          });
        });
        return;
      }
      // 국내(korea.html) 코스 지도: 날짜별 선(.map-leg.day-N) 중 고른 구간 하나만 진하게
      if (map.matches('svg.course-map')) {
        var day = Number(tab.dataset.gmDay) || 0;
        var i = Number(tab.dataset.gmI) || 0;
        var within = day > 0 ? i - 2 : i - 1;           // 둘째 날 이후의 '숙소 → 첫 장소'는 지도에 선이 없다
        var all = Array.prototype.slice.call(map.querySelectorAll('.map-leg'));
        var dayLegs = all.filter(function (el) { return el.classList.contains('day-' + (day + 1)); });
        var target = within >= 0 ? dayLegs[within] || null : null;
        map.classList.toggle('is-leg', !!target);
        all.forEach(function (el) { el.classList.toggle('is-on', el === target); });
      }
    },
    // 지금 화면에 있는 .gs의 장소명 줄바꿈을 다시 맞춘다(리사이즈·수동 호출용)
    fit: function (scope) { fitAll(scope); }
  };

  window.GmapsCourse = GmapsCourse;

  document.addEventListener('click', function (event) {
    var tab = event.target && event.target.closest ? event.target.closest('[data-gm-leg]') : null;
    if (tab) GmapsCourse.pick(tab);
  });
  document.addEventListener('keydown', function (event) {
    var tab = event.target && event.target.closest ? event.target.closest('[data-gm-leg]') : null;
    var step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!tab || !step) return;
    var tabs = Array.prototype.slice.call(tab.closest('.gs').querySelectorAll('[role="tab"]'));
    var next = tabs[(tabs.indexOf(tab) + step + tabs.length) % tabs.length];
    event.preventDefault();
    GmapsCourse.pick(next);
    next.focus();
  });
})();
