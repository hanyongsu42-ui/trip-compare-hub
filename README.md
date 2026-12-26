# 여행 경비 비교 허브 (trip-compare-hub)

중국 28개 도시(주말 1박 3일)와 일본 23개 도시(주말 3박 4일)의 예상 경비·테마 적합도를 비교하는 정적 웹앱 허브입니다.
GitHub Pages로 배포되며, 원본은 스토어 미니앱(`work/mini-apps/china-trip-store/`, `work/mini-apps/japan-trip-store/`)을 복사해 웹 전용 확장(블로그·제휴 카드·GA4·AdSense 슬롯·SEO)만 덧붙인 것입니다.

- **허브**: https://hanyongsu42-ui.github.io/trip-compare-hub/
- **중국 28개 도시**: https://hanyongsu42-ui.github.io/trip-compare-hub/china.html
- **일본 23개 도시**: https://hanyongsu42-ui.github.io/trip-compare-hub/japan.html
- **저장소**: https://github.com/hanyongsu42-ui/trip-compare-hub (공개, `main` / `(root)`, 빌드 없음)
- **연결 블로그**: https://daily-issue-note-kr.tistory.com (카테고리 `중국 여행` · `일본 여행`)

외부 서버·API·폰트·이미지 CDN 없음. 로그인·결제·개인정보 수집 없음. 외부 요청은 GA4(`googletagmanager.com` / `google-analytics.com`)뿐입니다.

## 파일

| 파일 | 역할 |
|---|---|
| `index.html` | 허브 랜딩(국가 카드 2개, 최근 중국 여행기 13편, 안내·푸터) |
| `china.html` | 중국 28개 도시 앱 + 허브 확장(상단 내비, 상세 하단 `여행기 · 예약` 블록) |
| `japan.html` | 일본 23개 도시 앱 + 허브 확장 |
| `sea.html` | 동남아·대만·괌·사이판 25개 도시 앱 + 허브 확장 |
| `korea.html` | 국내 30개 도시 앱 + 허브 확장 |
| `gmaps-step.js` | **공통 모듈**: 상세 시트의 구간별 구글 지도 길찾기(② 스텝퍼형 UI) + CSS 주입. china·japan·sea·korea가 함께 쓴다. |
| `course-timeline.js` | **공통 모듈**: 상세 시트의 `추천 코스` 타임라인(중국·일본·동남아, korea.html의 `추천 코스`와 같은 모양) + CSS 주입. china·japan·sea가 함께 쓴다. |
| `fx-hub.js` | 환율 자동 갱신(무료 API + `fx-rates.json` 스냅샷 폴백) |
| `fx-rates.json` | 환율 스냅샷(매일 07:00 KST GitHub Actions가 갱신) |
| `affiliate-config.js` | **운영 설정 한 곳**: 제휴 링크, 도시별 블로그 글, GA4, AdSense, `TripHub` 렌더러 |
| `og.png` | OG/Twitter 카드 이미지 1200×630 |

로컬 작업본: `work/web-apps/trip-compare-hub/` (`app/` = 이 저장소와 같은 내용, `build/patch_apps.py` = 원본 앱 → 웹 확장 패치, `build/build_og.py`, `verify_local.py`, `verify_live.py`, `screenshots/`, `MONETIZATION-PLAN.md`).

## 상세 화면의 `여행기 · 예약` 블록

도시 상세 시트 맨 아래에 `affiliate-config.js`의 `TripHub.detailExtras()`가 그립니다.

1. **블로그 여행기 버튼**
   - 발행된 도시(아래 13개) → 해당 티스토리 글(`https://daily-issue-note-kr.tistory.com/{번호}`)으로 이동.
   - 아직 글이 없는 도시 → `중국 여행`/`일본 여행` 카테고리로 이동(문구: "이 도시의 여행기는 아직 없어요").
   - 일본은 아직 발행 글이 없어 23개 도시 모두 카테고리로 연결됩니다.
2. **`항공권 · 숙소 · 액티비티 확인` 카드** — 트립닷컴 / 아고다 / 마이리얼트립 / 클룩 4버튼.
   - 제휴 승인 전(2026-12-26~): `enabled:false` → **선택한 도시의 검색 결과 화면**으로 바로 간다. 공항·아고다 코드는 `affiliate-config.js`의 `airports` 표.
     - 트립닷컴 → 왕복 항공권 `kr.trip.com/flights/showfarefirst?dcity=icn&acity={tc}&ddate=…&rdate=…&triptype=rt` (인천 출발)
     - 마이리얼트립 → 왕복 항공권 `air-web.myrealtrip.com/results?trip=A.ICN.{mrt}.{ddate}/{mrt}.A.ICN.{rdate}&…&tripType=ROUND_TRIP`
     - 아고다 → 숙소 `agoda.com/ko-kr/search?city={agoda}&checkIn={ddate}&los={nights}`
     - 클룩 → `/ko/search/result/?query=도시명`
   - 날짜는 **다가오는 금요일 출발** 기준 자동 계산(한국 시각). 중국 2박(금~일), 일본·동남아·유럽 3박(금~월), 국내는 그 페이지의 1박 2일·2박 3일 선택. 카드 아래 한 줄(`.hub-aff-meta`)에 인천 ↔ 공항·날짜가 표시된다. 76개 해외 도시(중국 28·일본 23·동남아 25)와 유럽 20코스는 공항 코드가 있고, 국내 30도시는 왕복 항공권 링크 없이 아고다 도시 ID만 둔다(트립닷컴은 첫 화면, 마이리얼트립은 도시 검색).
   - 제휴 승인 후: `affiliate-config.js`에 `affiliateId`와 `linkTemplate`을 넣고 `enabled:true`로 바꾸면 51개 도시 버튼이 한 번에 제휴 링크로 전환됩니다(HTML 수정 없음). 그때 카드 안내 문구도 대가성 고지로 자동 전환됩니다.
3. **AdSense 슬롯** — `.hub-ad[data-ad-slot="detail-bottom"]`(허브는 `hub-bottom`). `adsense.enabled:false`인 동안에는 `hidden`이라 빈 박스가 보이지 않습니다.

### 발행된 중국 여행기 → 도시 id (2026-12-24 확인, 모두 HTTP 200)

| 도시 id | 글 | 도시 id | 글 |
|---|---|---|---|
| shanghai | /27 | chongqing | /49 |
| beijing | /30 | hangzhou | /52 |
| hongkong | /34 | suzhou | /54 |
| macau | /36 | xian | /58 |
| guangzhou | /39 | nanjing | /61 |
| shenzhen | /43 | qingdao | /64 |
| chengdu | /46 | | |

새 도시 글이 발행되면 `affiliate-config.js`의 `blogPosts.china`(또는 `japan`)에 한 줄 추가하면 됩니다.

```js
harbin: { id: 65, title: '하얼빈 주말여행, …' },
```

## GA4

- 측정 ID **`G-YZJYK4MC7M`** — 데일리 이슈 노트 블로그·아파트 비교 앱과 같은 속성/스트림입니다. `linker.domains`에 `daily-issue-note-kr.tistory.com`, `apt-explorer-blog.onrender.com`, `hanyongsu42-ui.github.io`를 넣어 블로그 ↔ 허브 이동이 한 방문으로 이어집니다.
- 이벤트

| 이벤트 | 언제 | 주요 파라미터 |
|---|---|---|
| `city_detail` | 도시 상세 시트 열기 | `country`(china/japan), `city_id`, `city_name`, `placement:'detail'` |
| `blog_click` | 블로그 버튼/링크 클릭(상세·내비·허브) | `country`, `city_id`, `placement`(detail/nav/hub/hub_list), `link_url` |
| `affiliate_click` | 예약 카드 버튼 클릭 | `provider`(tripcom/agoda/myrealtrip/klook), `mode`(search/affiliate), `country`, `city_id`, `link_url` |

- 허브 트래픽을 블로그 리포트와 분리하고 싶으면 GA 관리 → 데이터 스트림에서 `여행 경비 비교 허브` 웹 스트림을 새로 만들고 그 측정 ID를 `ga4.measurementId`에 넣으세요. 끄려면 `ga4.enabled:false`.

## 제휴 켜는 방법 (승인 후)

`affiliate-config.js`의 해당 항목만 고칩니다. 예(마이리얼트립):

```js
myrealtrip: {
  label: '마이리얼트립', kind: '항공권 · 투어',
  enabled: true,
  affiliateId: '발급받은-ID',
  subId: 'trip-hub',
  linkTemplate: 'https://파트너대시보드에서-받은-형식?…{affiliateId}…',
  searchTemplate: 'https://www.myrealtrip.com/search?q={q}',
  searchUrl: 'https://www.myrealtrip.com/'
}
```

- `linkTemplate` 자리표시자: `{affiliateId}` `{subId}` `{q}`(도시명 URL 인코딩) `{cityId}` `{placement}`.
- `enabled:true`라도 `affiliateId` 또는 `linkTemplate`이 비어 있으면 자동으로 검색 링크 모드로 남습니다(깨진 링크 방지).
- 제휴 링크가 켜지면 버튼의 `rel`이 `noopener sponsored`로 바뀌고 카드 문구가 대가성 고지로 바뀝니다. 블로그 글에도 글 상단(제목/첫 부분)에 대가성 문구를 넣어야 합니다.
- 아고다·클룩이 도메인 인증 메타 태그를 요구하면 사이트가 준 `<meta …>`를 각 HTML의 `<head>`(이미 있는 `theme-color` 아래)에 붙이고 다시 올리면 됩니다.

## AdSense 켜는 방법 (승인 후)

```js
adsense: {
  enabled: true,
  client: 'ca-pub-0000000000000000',
  slots: { 'detail-bottom': '1111111111', 'hub-bottom': '2222222222' }
}
```

## 추천 코스 타임라인 (`course-timeline.js` · 2026-12-26)

중국·일본·동남아 76개 도시 상세 시트의 `추천 코스` 블록은 `루트 지도(routeMapHTML)` → `구글 지도 스텝퍼(GmapsCourse)` → `추천 코스 타임라인(CourseTimeline.html)` 순서다. korea.html 상세의 `추천 코스`(코스 지도 → 스텝퍼 → Day 타임라인)와 같은 모양이고, 데이터는 기존 `city.route`([[이름, 위도*1000, 경도*1000, 다음 구간 분, 이동수단], …])를 그대로 쓴다 — 지도·스텝퍼와 번호·이름·이동 시간이 모두 일치한다.

- 첫 장소(공항)는 `✈`, 나머지는 1, 2, 3 … 번호(지도·스텝퍼와 같은 번호). 누적 시간은 `+35분`처럼 공항 도착부터 이동 시간만 더한 값.
- 이동 줄은 `공항에서 지하철 35분` / `택시 20분`처럼 gmaps-step.js와 같은 이동수단 이름.
- 2026-12-26 이전 지도 아래에 있던 한 줄 요약(`.rm-gd`)은 타임라인으로 대신해 뺐다.
- 스타일은 `course-timeline.js`가 `<style id="course-timeline-css">`로 한 번만 넣는다(HTML `<head>`에는 `<script src="course-timeline.js"></script>` 한 줄만).

## 구간별 구글 지도 길찾기 (② 스텝퍼형 · `gmaps-step.js`)

상세 시트의 `추천 루트 지도` 아래에 번호(`✈`, ①~) 스텝퍼가 있고, 번호를 누르면 그 구간(`출발 → 도착`, 이동수단·소요시간 배지)의 카드가 `🗺️ 구글 지도로 길찾기`(구간 1개: `origin`/`destination`, `waypoints` 없음) + `📍 도착지 보기`(`/maps/search`) 버튼으로 바뀝니다. 고른 구간은 위 SVG 지도에서도 진하게 표시됩니다(`.routemap.is-leg` · 국내는 `svg.course-map.is-leg`).

**지역별 `travelmode`** (2026-12-25 구글 지도 웹 실측 기준)

| 지역 | 도시 | 규칙 | 안내 문구 |
|---|---|---|---|
| `cn` | 중국 본토 26개 도시 | 도보(`w`)만 `walking`, 나머지(지하철·전철·버스·택시·기차 등) `driving` | 중국 본토는 구글 지도에 지하철·버스 경로가 없어 자동차 경로로 열려요. 실제 이동은 고덕지도(Amap)로 확인하세요. |
| `intl` | 홍콩·마카오 · 일본 23 · 동남아 25개 도시 | 택시·차량(`t`) `driving`, 도보(`w`) `walking`, 나머지 `transit` | 고른 구간만 구글 지도 새 탭으로 열려요 · 무료 |
| `kr` | 국내 30개 도시 | 전부 `transit` (1박 2일·2박 3일 탭 바꾸면 즉시 갱신, 둘째 날 이후 "숙소 → 첫 장소"는 `origin` 생략 = 현재 위치 출발) | 국내는 구글 지도에 자동차·도보 길찾기가 아직 없어 대중교통으로 열려요 · 새 탭 · 무료 |

- 호출: `GmapsCourse.buttonHTML(city.route, city.name, 'cn'|'intl')` (china·japan·sea), 국내는 `krGmapsHTML(city)`가 `GmapsCourse.stepsHTML(days, { region: 'kr' })` 호출.
- 긴 장소명 줄바꿈: `gmaps-step.js`의 `fitName()`이 실제 글자 폭을 재서 390px에서 한 글자만 떨어지는 줄이 생기지 않도록 균형 잡힌 지점에 `<wbr>`를 넣거나(자연 경계 우선) 글자를 조금 줄입니다(최소 0.85배). 스팟 7곳 도시는 `.gs-row[data-n="7"]` 칸을 넓혀 가로 스크롤 + 오른쪽 페이드(`is-scroll`).
- 스타일은 `gmaps-step.js`가 `<style id="gmaps-step-css">`로 한 번만 넣습니다(HTML `<head>`에는 `<script src="gmaps-step.js"></script>` 한 줄만).

## 다시 배포하기

1. `work/web-apps/trip-compare-hub/app/`에서 파일을 고친 뒤(원본 앱을 바꿨다면 `python3 build/patch_apps.py` 재실행).
2. GitHub `hanyongsu42-ui/trip-compare-hub` → Add file → Upload files에 바뀐 파일만 올리고 커밋.
3. 1~2분 뒤 라이브 반영. `index.html`·`china.html`·`japan.html`은 `affiliate-config.js`를 상대 경로(`affiliate-config.js`)로 불러오므로 같은 폴더에 두면 됩니다. 브라우저가 옛 설정을 캐시하면 `affiliate-config.js?v=2`처럼 쿼리를 올리면 됩니다.

## 검증 (2026-12-24)

| 점검 | 결과 |
|---|---|
| 로컬(`verify_local.py`) 데스크톱 1440×900 · 모바일 390×844@2x | 가로 넘침 0px · 콘솔 오류 0 · 실패/4xx 0 |
| 라이브(`verify_live.py`, `live-verify-result.json`) 같은 6개 뷰 | 가로 넘침 0px · 콘솔 오류 0 · 실패/4xx 0 |
| 라이브 5개 파일 | HTTP 200 · sha256 로컬과 일치 |
| 허브 → 중국 → 칭다오 상세 → 일본 → 오사카 상세 이동 | 정상, 카드 28/23개 |
| 이벤트 | `city_detail` · `blog_click` · `affiliate_click` 발생 확인(허브 `blog_click` 포함), GA4 `collect` 요청 확인 |
| OG 이미지 | `og:image` 200 (1200×630) |
| AdSense 슬롯 | `hidden` 유지(빈 박스 없음) |

스크린샷: `work/web-apps/trip-compare-hub/screenshots/live-*.png` (허브·중국 상세·일본 상세, 데스크톱/모바일).

## 한계

- 예상 경비는 2026-12-23(중국)·2026-12-24(일본) 원고 기준 참고용 추정치이며 실제 항공·숙소 요금을 연동하지 않습니다.
- 트립닷컴(왕복 항공권)·마이리얼트립(왕복 항공권)·아고다(도시 숙소)·클룩(도시 검색) 딥링크는 2026-12-26 브라우저에서 대표 도시로 확인했습니다. 다만 사이트가 자동화 접속을 막아(트립닷컴 432 whalegate · 클룩 403) 헤드리스 일괄 자동 확인은 트립닷컴·클룩에서 못 했고, URL 형식은 126개 도시 전부 코드 단위로 점검했습니다.
- 일본 여행 글은 아직 0편이라 모든 일본 도시가 카테고리로 연결됩니다.
- 실제 아이폰·갤럭시 기기와 사파리·파이어폭스에서는 확인하지 못했습니다(Chromium 헤드리스 기준).
