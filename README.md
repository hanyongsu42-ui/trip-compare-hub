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
   - 제휴 승인 전: `enabled:false` → 검증된 검색 링크(마이리얼트립 `/search?q=도시명`, 클룩 `/ko/search/result/?query=도시명`) 또는 각 사이트 첫 화면(트립닷컴·아고다).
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
- 트립닷컴·아고다의 도시별 검색 URL 형식은 확인하지 못해 승인 전에는 첫 화면으로 연결합니다.
- 일본 여행 글은 아직 0편이라 모든 일본 도시가 카테고리로 연결됩니다.
- 실제 아이폰·갤럭시 기기와 사파리·파이어폭스에서는 확인하지 못했습니다(Chromium 헤드리스 기준).
