/* =========================================================================
   여행 웹 허브 공용 — 추천 코스 타임라인 (korea.html '추천 코스'와 같은 모양)
   china.html · japan.html · sea.html 이 함께 쓴다. (korea.html 은 자체 timelineHTML)

   - city.route = [[이름, 위도*1000, 경도*1000, 다음 구간 분, 이동수단], ...] 를
     그대로 읽는다. 위의 루트 지도(routeMapHTML)와 구글 지도 스텝퍼(GmapsCourse)가
     쓰는 같은 배열이라 번호·이름·이동 시간이 모두 일치한다.
   - route[i][3] 은 i번째 장소 → i+1번째 장소 이동 시간(분), route[i][4] 는 이동수단.
     첫 장소(공항)는 ✈, 나머지는 1, 2, 3 … 번호.
   - 스타일은 이 파일이 <style id="course-timeline-css"> 로 한 번만 넣는다.
     HTML <head> 에는 <script src="course-timeline.js"></script> 한 줄만.
   ========================================================================= */
(function () {
  'use strict';

  var CSS = [
    '.ct-course{margin-top:14px;padding-top:14px;border-top:1.5px dashed #e3d7c1}',
    '.ct-course h4{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px;margin:0;font-size:14px;line-height:1.45;color:#1c252c;font-weight:700}',
    '.ct-course h4 b{padding:1px 9px;border-radius:99px;background:#b4532f;color:#fff;font-size:14px;font-weight:700;line-height:1.5}',
    '.ct-course h4 span{color:#5f6a71;font-size:12px;font-weight:400}',
    '.ct-course ol{display:block;margin:8px 0 0;padding:0;list-style:none}',
    '.ct-course ol li{display:grid;grid-template-columns:78px 22px minmax(0,1fr);align-items:center;gap:0 8px;margin:0;padding:0;color:#1c252c;font-size:14px;line-height:1.45;list-style:none}',
    '.ct-course ol li::before{content:none}',
    '.ct-course time{color:#4e5a61;font-size:13px;font-variant-numeric:tabular-nums;text-align:right;white-space:nowrap}',
    '.ct-course ol li i{display:grid;place-items:center;height:22px;border-radius:50%;background:#b4532f;color:#fff;font-size:12px;font-style:normal;font-weight:700;line-height:1}',
    '.ct-course ol li.ct-air i{background:#46525c;font-size:11px}',
    '.ct-course ol li > p{grid-column:2 / -1;margin:0 0 0 10px;padding:4px 0 4px 18px;border-left:2px solid #e3d7c1;color:#5f6a71;font-size:12px;line-height:1.45}',
    '.ct-course ol li > b{min-width:0;color:#1c252c;font-weight:700;word-break:keep-all;overflow-wrap:anywhere}',
    '.ct-note{margin:12px 0 0;color:#5f6a71;font-size:12.5px;line-height:1.5}'
  ].join('\n');

  if (!document.getElementById('course-timeline-css')) {
    var styleEl = document.createElement('style');
    styleEl.id = 'course-timeline-css';
    styleEl.textContent = CSS;
    (document.head || document.documentElement).appendChild(styleEl);
  }

  var MODE = {
    s: '지하철', t: '택시', w: '도보', h: '고속철', r: '전철',
    b: '버스', c: '케이블카', f: '배', a: '공항철도'
  };

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function duration(minutes) {
    var hours = Math.floor(minutes / 60);
    var rest = minutes % 60;
    return [hours && hours + '시간', (rest || !hours) && rest + '분'].filter(Boolean).join(' ');
  }

  /* city.route 를 코스 타임라인 HTML 로 그린다. route 가 없으면 빈 문자열. */
  function html(city) {
    var route = city && city.route;
    if (!route || route.length < 2) return '';
    var total = 0;
    for (var k = 0; k < route.length - 1; k++) total += Number(route[k][3]) || 0;

    var rows = [];
    var passed = 0;
    for (var i = 0; i < route.length; i++) {
      var stop = route[i];
      if (i === 0) {
        rows.push('<li class="ct-air"><time>도착</time><i aria-hidden="true">✈</i><b>' + esc(stop[0]) + '</b></li>');
        continue;
      }
      var prev = route[i - 1];
      var mins = Number(prev[3]) || 0;
      passed += mins;
      rows.push('<li>' +
        '<p>' + (i === 1 ? '공항에서 ' : '') + esc(MODE[prev[4]] || '이동') + ' ' + duration(mins) + '</p>' +
        '<time>+' + duration(passed) + '</time>' +
        '<i aria-hidden="true">' + i + '</i>' +
        '<b>' + esc(stop[0]) + '</b>' +
        '</li>');
    }

    return '<div class="ct-course">' +
      '<h4><b>코스 A</b><span>공항 도착 기준 누적 · 이동 합계 ' + duration(total) + '</span></h4>' +
      '<ol>' + rows.join('') + '</ol>' +
      '</div>' +
      '<p class="ct-note">누적 시간은 이동 시간만 더한 값이라 둘러보는 시간은 따로 잡아야 해요. 번호는 위 지도·구글 지도 스텝퍼와 같은 순서예요.</p>';
  }

  window.CourseTimeline = { html: html, duration: duration };
})();
