/* 무료 환율 자동 갱신 — 서버비 0원 · 슬립 0초 · API 키 0 · 카드 0
 * 1) 같은 사이트의 정적 스냅샷 fx-rates.json(매일 07:00 KST GitHub Actions가 갱신)을 먼저 읽어 즉시 표시
 * 2) open.er-api.com 공개 API(ExchangeRate-API open endpoint, 키 불필요)를 함께 조회해 더 최신 값이면 갱신
 * 3) 둘 다 실패하면(오프라인·차단) 조용히 아무것도 표시하지 않음 — 콘솔 에러 없음
 * 4) pageshow 등에서 재방문 시에도 계속 쓸 수 있도록 응답은 no-store로 읽음
 */
(function () {
  'use strict';
  var API_URL = 'https://open.er-api.com/v6/latest/KRW';
  var SNAPSHOT_URL = 'fx-rates.json';
  var KST_OFFSET = 9 * 60 * 60 * 1000;
  var state = { rates: null, date: '', updatedAt: '', source: '', sourceUrl: '' };
  var listeners = [];

  function kst(ms) {
    var d = new Date(ms + KST_OFFSET);
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return {
      date: d.getUTCFullYear() + '-' + p(d.getUTCMonth() + 1) + '-' + p(d.getUTCDate()),
      time: p(d.getUTCHours()) + ':' + p(d.getUTCMinutes())
    };
  }

  function snapshot() {
    return { rates: state.rates, date: state.date, updatedAt: state.updatedAt, source: state.source, sourceUrl: state.sourceUrl };
  }

  function emit() {
    listeners.slice().forEach(function (fn) { try { fn(snapshot()); } catch (e) {} });
    try { document.dispatchEvent(new CustomEvent('fxhub:update', { detail: snapshot() })); } catch (e) {}
  }

  function apply(rates, meta, live) {
    if (!rates || typeof rates !== 'object' || !meta || !meta.date) return;
    if (state.rates && state.source === 'live' && !live) return;   // 실시간 값이 이미 있으면 스냅샷으로 덮지 않음
    if (state.rates && state.source === 'snapshot' && !live) return; // 스냅샷은 한 번만
    var copy = { KRW: 1 };
    Object.keys(rates).forEach(function (k) {
      var v = Number(rates[k]);
      if (v > 0) copy[String(k).toUpperCase()] = v;
    });
    state.rates = copy;
    state.date = meta.date;
    state.updatedAt = meta.updatedAt || '';
    state.source = live ? 'live' : 'snapshot';
    state.sourceUrl = meta.sourceUrl || '';
    emit();
  }

  function loadSnapshot() {
    if (typeof fetch !== 'function') return;
    fetch(SNAPSHOT_URL, { cache: 'no-store' })
      .then(function (r) { return r && r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d || !d.rates) return;
        apply(d.rates, {
          date: d.date_kst || String(d.updated_at_kst || '').slice(0, 10),
          updatedAt: d.updated_at_kst || '',
          sourceUrl: d.source_url || ''
        }, false);
      })
      .catch(function () {});
  }

  function loadLive() {
    if (typeof fetch !== 'function') return;
    var ctl = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = ctl ? setTimeout(function () { try { ctl.abort(); } catch (e) {} }, 4500) : 0;
    var opts = { cache: 'no-store' };
    if (ctl) opts.signal = ctl.signal;
    fetch(API_URL, opts)
      .then(function (r) { return r && r.ok ? r.json() : null; })
      .then(function (d) {
        if (timer) clearTimeout(timer);
        if (!d || d.result !== 'success' || !d.rates || !d.time_last_update_unix) return;
        var k = kst(Number(d.time_last_update_unix) * 1000);
        apply(d.rates, {
          date: k.date,
          updatedAt: k.date + ' ' + k.time,
          sourceUrl: API_URL
        }, true);
      })
      .catch(function () { if (timer) clearTimeout(timer); });
  }

  function krwPer(code) {
    if (!state.rates || !code) return null;
    var r = state.rates[String(code).toUpperCase()];
    return r > 0 ? 1 / r : null;
  }

  function onUpdate(fn) {
    if (typeof fn !== 'function') return;
    listeners.push(fn);
    if (state.rates) { try { fn(snapshot()); } catch (e) {} }
  }

  function fmtKrw(v) {
    if (v == null || !isFinite(v)) return '';
    if (v >= 1000) return Math.round(v).toLocaleString('ko-KR');
    if (v >= 10) return (Math.round(v * 10) / 10).toLocaleString('ko-KR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    if (v >= 1) return (Math.round(v * 100) / 100).toLocaleString('ko-KR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return (Math.round(v * 1000) / 1000).toLocaleString('ko-KR', { minimumFractionDigits: 3, maximumFractionDigits: 3 });
  }

  function pct(delta) {
    if (delta == null || !isFinite(delta)) return '';
    var v = delta * 100;
    if (Math.abs(v) < 0.05) return '0.0%';
    return (v > 0 ? '+' : '-') + Math.abs(v).toFixed(1) + '%';
  }

  window.FxHub = {
    krwPer: krwPer,
    onUpdate: onUpdate,
    state: function () { return snapshot(); },
    fmtKrw: fmtKrw,
    pct: pct,
    API_URL: API_URL,
    SNAPSHOT_URL: SNAPSHOT_URL
  };

  loadSnapshot();
  loadLive();
})();
