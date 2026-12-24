/* ============================================================================
 * 여행 경비 비교 허브 (trip-compare-hub) — 제휴 링크 · 블로그 · GA4 · AdSense 설정
 * ----------------------------------------------------------------------------
 * 이 파일 하나만 고치면 51개 도시(중국 28 + 일본 23) 상세 화면의 버튼이 모두 바뀝니다.
 * 배포처: https://hanyongsu42-ui.github.io/trip-compare-hub/
 *
 *  [제휴 승인 전]  enabled: false  → 각 사이트의 '검증된 검색 링크'로 연결 (수수료 없음)
 *  [제휴 승인 후]  enabled: true + affiliateId + linkTemplate 입력
 *                  → 같은 버튼이 도시별 제휴 링크로 자동 전환 (HTML 수정 불필요)
 *
 * linkTemplate 에 쓸 수 있는 자리표시자
 *   {affiliateId}  제휴 대시보드에서 받은 추적 ID(필수)
 *   {subId}        세부 구분용 값 (기본 'trip-hub')
 *   {q}            도시명 URL 인코딩 (예: %EC%98%A4%EC%82%AC%EC%B9%B4)
 *   {cityId}       도시 id (예: osaka)
 *   {placement}    노출 위치 (기본 'detail')
 *
 * 가짜 제휴 ID·깨진 링크를 넣지 마세요. enabled 를 켤 때는 affiliateId 와
 * linkTemplate 이 둘 다 있어야 하며, 없으면 자동으로 검색 링크로 남습니다.
 * ========================================================================== */
(function () {
  'use strict';

  var BLOG = 'https://daily-issue-note-kr.tistory.com';

  var CONFIG = {
    siteUrl: 'https://hanyongsu42-ui.github.io/trip-compare-hub/',
    blogUrl: BLOG,

    /* 블로그 카테고리 (2026-12-24 HTTP 200 확인) */
    blogCategories: {
      china: BLOG + '/category/' + encodeURIComponent('중국 여행'),
      japan: BLOG + '/category/' + encodeURIComponent('일본 여행')
    },

    /* 도시별 발행된 티스토리 여행기 — 2026-12-24 실제 확인한 글 번호만 */
    blogPosts: {
      china: {
        shanghai: { id: 27, title: '상해 주말여행, 연차 없이 가능할까? 퇴근 후 출발 직장인 동선 총정리' },
        beijing: { id: 30, title: '베이징 주말여행, 연차 0일로 자금성·만리장성 다 보는 직장인 동선' },
        hongkong: { id: 34, title: '홍콩 주말여행, 연차 0일로 피크·빅부다까지 찍는 직장인 동선 2가지' },
        macau: { id: 36, title: '마카오 주말여행, 금요일 밤 직항 없어도 1박 3일 가능한 직장인 동선' },
        guangzhou: { id: 39, title: '광저우 주말여행, 퇴근 후 밤 비행기로 딤섬·광저우타워 다 챙기는 동선' },
        shenzhen: { id: 43, title: '선전 주말여행, 연차 없이 금요일 밤 떠나 홍콩으로 돌아오는 직장인 꿀동선' },
        chengdu: { id: 46, title: '청두 주말여행, 연차 0일로 판다·훠궈·변검 다 챙기는 직장인 동선' },
        chongqing: { id: 49, title: '충칭 주말여행, 금요일 직항 없어도 청두 찍고 1박 3일 되는 직장인 동선' },
        hangzhou: { id: 52, title: '항저우 주말여행, 직항 없는 금요일 밤에도 서호·영은사 다 보는 직장인 동선' },
        suzhou: { id: 54, title: '쑤저우 주말여행, 상하이에서 21분? 금요일 밤 떠나 정원 3곳 도는 직장인 동선' },
        xian: { id: 58, title: '시안 주말여행, 연차 없이 병마용이 된다고? 금요일 밤 직항 타는 직장인 동선' },
        nanjing: { id: 61, title: '난징 주말여행, 연차 0일로 될까? 금요일 밤 8시 50분 직항 타는 직장인 동선' },
        qingdao: { id: 64, title: '칭다오 주말여행, 맥주박물관이 휴관이라고? 금요일 밤 직항 타는 직장인 동선' }
      },
      japan: {}
    },

    /* GA4 — 데일리 이슈 노트 블로그·아파트 비교 앱과 같은 속성/스트림 (G-YZJYK4MC7M).
       같은 측정 ID라 linker 로 도메인을 이어 한 방문으로 잡히게 한다.
       별도 리포트가 필요하면 GA 관리 → 데이터 스트림 → '여행 경비 비교 허브' 스트림을
       새로 만들고 그 측정 ID로 바꾸면 된다. 끄려면 enabled:false. */
    ga4: {
      enabled: true,
      measurementId: 'G-YZJYK4MC7M',
      linkerDomains: [
        'daily-issue-note-kr.tistory.com',
        'apt-explorer-blog.onrender.com',
        'hanyongsu42-ui.github.io'
      ]
    },

    /* AdSense — 2026-12-28 신청 예정. 승인 후 client('ca-pub-…')와 슬롯 ID를 넣고
       enabled:true 로 바꾸면 숨겨 둔 슬롯 자리에 광고가 자동으로 붙는다.
       승인 전에는 빈 박스도 그리지 않는다(hidden). */
    adsense: {
      enabled: false,
      client: '',
      slots: {
        'detail-bottom': '',
        'hub-bottom': ''
      }
    },

    /* 제휴 프로그램 — 모두 승인 전(enabled:false). 검색 링크는 2026-12-24 실제 확인.
       - myrealtrip: /search?q=도시명  → 그 도시의 투어·호텔·항공권 검색 결과
       - klook:      /ko/search/result/?query=도시명 → 그 도시 액티비티 검색 결과
       - tripcom / agoda: 도시별 검색 URL 형식이 확인되지 않아 첫 화면으로 보냄.
         승인 후 linkTemplate 에 추적 링크를 넣으면 도시별 제휴 링크로 전환된다. */
    affiliateOrder: ['tripcom', 'agoda', 'myrealtrip', 'klook'],
    affiliates: {
      tripcom: {
        label: '트립닷컴',
        kind: '항공권 · 숙소',
        enabled: false,
        affiliateId: '',
        subId: 'trip-hub',
        linkTemplate: '',   // 승인 후 예: 'https://kr.trip.com/?allianceid={affiliateId}&sid={subId}'
        searchTemplate: '',
        searchUrl: 'https://kr.trip.com/'
      },
      agoda: {
        label: '아고다',
        kind: '숙소',
        enabled: false,
        affiliateId: '',
        subId: 'trip-hub',
        linkTemplate: '',   // 승인 후 예: 'https://www.agoda.com/ko-kr/?cid={affiliateId}'
        searchTemplate: '',
        searchUrl: 'https://www.agoda.com/ko-kr/'
      },
      myrealtrip: {
        label: '마이리얼트립',
        kind: '항공권 · 투어',
        enabled: false,
        affiliateId: '',
        subId: 'trip-hub',
        linkTemplate: '',   // 승인 후: 대시보드에서 만든 링크 형식
        searchTemplate: 'https://www.myrealtrip.com/search?q={q}',
        searchUrl: 'https://www.myrealtrip.com/'
      },
      klook: {
        label: '클룩',
        kind: '액티비티 · 입장권',
        enabled: false,
        affiliateId: '',
        subId: 'trip-hub',
        linkTemplate: '',   // 승인 후 예: 'https://www.klook.com/ko/?aid={affiliateId}'
        searchTemplate: 'https://www.klook.com/ko/search/result/?query={q}',
        searchUrl: 'https://www.klook.com/ko/'
      }
    }
  };

  /* ---------- helpers ---------- */
  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function fill(template, tokens) {
    return String(template).replace(/\{(\w+)\}/g, function (match, key) {
      return Object.prototype.hasOwnProperty.call(tokens, key) ? tokens[key] : match;
    });
  }

  /* 도시 1곳에 대한 제휴(또는 검색) 링크를 만든다.
     반환: { url, mode: 'affiliate' | 'search', provider } 또는 null */
  function buildAffiliateUrl(providerKey, city, opts) {
    var p = CONFIG.affiliates[providerKey];
    if (!p) return null;
    var name = city && city.name ? city.name : '';
    var tokens = {
      q: encodeURIComponent(name),
      cityId: city && city.id ? city.id : '',
      affiliateId: p.affiliateId || '',
      subId: p.subId || 'trip-hub',
      placement: (opts && opts.placement) || 'detail'
    };
    if (p.enabled && p.affiliateId && p.linkTemplate) {
      return { url: fill(p.linkTemplate, tokens), mode: 'affiliate', provider: providerKey };
    }
    if (p.searchTemplate) {
      return { url: fill(p.searchTemplate, tokens), mode: 'search', provider: providerKey };
    }
    if (p.searchUrl) {
      return { url: p.searchUrl, mode: 'search', provider: providerKey };
    }
    return null;
  }

  /* ---------- GA4 ---------- */
  function initGA() {
    var g = CONFIG.ga4 || {};
    if (!g.enabled || !g.measurementId) return;
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== 'function') {
      window.gtag = function () { window.dataLayer.push(arguments); };
    }
    window.gtag('js', new Date());
    window.gtag('config', g.measurementId, {
      linker: { domains: g.linkerDomains || [] }
    });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(g.measurementId);
    document.head.appendChild(s);
  }

  function track(name, params) {
    try {
      (window.__hubEvents = window.__hubEvents || []).push({ name: name, params: params || {} });
    } catch (e) { /* ignore */ }
    if (typeof window.gtag === 'function') {
      try { window.gtag('event', name, params || {}); } catch (e) { /* 계측 실패는 화면을 막지 않는다 */ }
    }
  }

  /* ---------- AdSense ---------- */
  function mountAds() {
    var a = CONFIG.adsense || {};
    if (!a.enabled || !a.client) return;
    var slots = document.querySelectorAll('.hub-ad[data-ad-slot]');
    for (var i = 0; i < slots.length; i++) {
      var el = slots[i];
      if (el.getAttribute('data-mounted') === '1') continue;
      var slotId = (a.slots && a.slots[el.getAttribute('data-ad-slot')]) || '';
      el.hidden = false;
      el.innerHTML = '<ins class="adsbygoogle" style="display:block" data-ad-client="' + esc(a.client) +
        '" data-ad-slot="' + esc(slotId) + '" data-ad-format="auto" data-full-width-responsive="true"></ins>';
      el.setAttribute('data-mounted', '1');
      try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) { /* ignore */ }
    }
    if (!window.__hubAdScript) {
      window.__hubAdScript = true;
      var s = document.createElement('script');
      s.async = true;
      s.crossOrigin = 'anonymous';
      s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(a.client);
      document.head.appendChild(s);
    }
  }

  /* ---------- 도시 상세 화면에 붙는 블로그·예약 카드 ---------- */
  function detailExtras(country, city) {
    if (!city || !CONFIG.blogPosts) return '';
    var posts = CONFIG.blogPosts[country] || {};
    var post = posts[city.id];
    var catUrl = CONFIG.blogCategories[country] || CONFIG.blogUrl;
    var blogHref = post ? (CONFIG.blogUrl + '/' + post.id) : catUrl;
    var blogLabel = post ? '블로그 여행기 보기' : (country === 'china' ? '중국 여행 글 모아보기' : '일본 여행 글 모아보기');
    var blogText = post
      ? post.title
      : '이 도시의 여행기는 아직 없어요 · ' + (country === 'china' ? '중국 여행' : '일본 여행') + ' 글 목록으로';

    var buttons = [];
    var hasAffiliate = false;
    var order = CONFIG.affiliateOrder || Object.keys(CONFIG.affiliates);
    for (var i = 0; i < order.length; i++) {
      var key = order[i];
      var link = buildAffiliateUrl(key, city, { placement: 'detail' });
      if (!link) continue;
      var p = CONFIG.affiliates[key];
      if (link.mode === 'affiliate') hasAffiliate = true;
      buttons.push(
        '<a class="hub-aff-btn" href="' + esc(link.url) + '" target="_blank" rel="' +
        (link.mode === 'affiliate' ? 'noopener sponsored' : 'noopener') +
        '" data-hub-event="affiliate_click" data-provider="' + esc(key) +
        '" data-mode="' + esc(link.mode) + '" data-country="' + esc(country) +
        '" data-city="' + esc(city.id) + '" data-placement="detail">' +
        '<b>' + esc(p.label) + '</b><small>' + esc(p.kind) + '</small><span aria-hidden="true">↗</span></a>'
      );
    }

    var note = hasAffiliate
      ? '이 링크는 제휴 링크예요. 링크를 통해 예약하면 운영자에게 일부 수수료가 지급될 수 있으며, 예약 가격은 같아요.'
      : '예약 전 최신 요금을 확인하세요. 지금은 각 사이트의 검색 화면으로 이동해요.';

    var html = '<div class="hub-extras">' +
      '<h3>여행기 · 예약</h3>' +
      '<a class="hub-blog-link" href="' + esc(blogHref) + '" target="_blank" rel="noopener"' +
      ' data-hub-event="blog_click" data-country="' + esc(country) + '" data-city="' + esc(city.id) +
      '" data-placement="detail">' +
      '<span class="hub-blog-k">' + esc(blogLabel) + '</span>' +
      '<span class="hub-blog-t">' + esc(blogText) + '</span>' +
      '<span class="hub-arrow" aria-hidden="true">→</span></a>';

    if (buttons.length) {
      html += '<section class="hub-aff" aria-labelledby="hub-aff-title"><h4 id="hub-aff-title">항공권 · 숙소 · 액티비티 확인</h4>' +
        '<p class="hub-aff-note">' + esc(note) + '</p>' +
        '<div class="hub-aff-grid">' + buttons.join('') + '</div></section>';
    }
    html += '<div class="hub-ad" data-ad-slot="detail-bottom" hidden></div>';
    html += '</div>';
    return html;
  }

  function onCityDetail(country, city) {
    if (!city) return;
    track('city_detail', {
      country: country,
      city_id: city.id,
      city_name: city.name,
      placement: 'detail'
    });
    mountAds();
  }

  /* 블로그 클릭·제휴 클릭은 문서 전체에서 한 번만 듣는다 (preventDefault 없음) */
  document.addEventListener('click', function (event) {
    var target = event.target;
    var el = target && target.closest ? target.closest('[data-hub-event]') : null;
    if (!el) return;
    var name = el.getAttribute('data-hub-event');
    var params = {
      placement: el.getAttribute('data-placement') || 'detail',
      country: el.getAttribute('data-country') || '',
      city_id: el.getAttribute('data-city') || '',
      link_url: el.href || ''
    };
    if (name === 'affiliate_click') {
      params.provider = el.getAttribute('data-provider') || '';
      params.mode = el.getAttribute('data-mode') || '';
    }
    track(name, params);
  }, true);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { mountAds(); });
  } else {
    mountAds();
  }

  initGA();

  window.TripHub = {
    config: CONFIG,
    buildAffiliateUrl: buildAffiliateUrl,
    detailExtras: detailExtras,
    onCityDetail: onCityDetail,
    track: track,
    mountAds: mountAds
  };
  window.buildAffiliateUrl = buildAffiliateUrl;
})();
