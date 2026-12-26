/* ============================================================================
 * 여행 경비 비교 허브 (trip-compare-hub) — 제휴 링크 · 블로그 · GA4 · AdSense 설정
 * ----------------------------------------------------------------------------
 * 이 파일 하나만 고치면 126개 도시·코스(중국 28 + 일본 23 + 동남아 25 + 국내 30 + 유럽 20)
 * 상세 화면의 버튼이 모두 바뀝니다.
 * 배포처: https://hanyongsu42-ui.github.io/trip-compare-hub/
 *
 *  [제휴 승인 전]  enabled: false  → 각 사이트의 '검증된 검색 링크'로 연결 (수수료 없음)
 *                  · 트립닷컴  → 선택한 도시의 **왕복 항공권** 검색 결과 (인천 출발, 다가오는 금요일~)
 *                  · 마이리얼트립 → 선택한 도시의 **왕복 항공권** 검색 결과 (같은 날짜)
 *                  · 아고다    → 선택한 도시의 **숙소** 검색 결과 (체크인·숙박 수 반영)
 *                  · 클룩      → 선택한 도시의 액티비티·입장권 검색 결과
 *  [제휴 승인 후]  enabled: true + affiliateId + linkTemplate 입력
 *                  → 같은 버튼이 도시별 제휴 링크로 자동 전환 (HTML 수정 불필요)
 *
 * linkTemplate 에 쓸 수 있는 자리표시자
 *   {affiliateId}  제휴 대시보드에서 받은 추적 ID(필수)
 *   {subId}        세부 구분용 값 (기본 'trip-hub')
 *   {q}            도시명 URL 인코딩 (예: %EC%98%A4%EC%82%AC%EC%B9%B4)
 *   {cityId}       도시 id (예: osaka)
 *   {placement}    노출 위치 (기본 'detail')
 *   {tc}           트립닷컴 항공 코드(예: osa)   {mrt} 마이리얼트립 코드(예: OSA)
 *   {agoda}        아고다 도시 ID(예: 9590)
 *   {ddate} {rdate} 출발·귀국일(YYYY-MM-DD, 다가오는 금요일 기준 자동 계산)
 *   {nights}       숙박 수(중국 2 · 일본/동남아/유럽 3)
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

    /* 제휴 프로그램 — 모두 승인 전(enabled:false).
       2026-12-26 도시별 딥링크로 바꿈: 선택한 도시의 왕복 항공권·숙소·액티비티
       '검색 결과' 화면으로 바로 간다 (아래 airports 표의 코드 사용).
       - tripcom    flightTemplate : kr.trip.com/flights/showfarefirst?dcity=icn&acity={tc}&… (왕복)
       - myrealtrip flightTemplate : air-web.myrealtrip.com/results?trip=A.ICN.{mrt}… (왕복)
       - agoda      hotelTemplate  : agoda.com/ko-kr/search?city={agoda}&checkIn={ddate}&los={nights}
       - klook      searchTemplate : klook.com/ko/search/result/?query={q}
       코드가 없는 도시(국내 등)는 예전처럼 검색 링크·첫 화면으로 남는다. */
    affiliateOrder: ['tripcom', 'agoda', 'myrealtrip', 'klook'],
    affiliates: {
      tripcom: {
        label: '트립닷컴',
        kind: '항공권 · 숙소',
        enabled: false,
        affiliateId: '',
        subId: 'trip-hub',
        linkTemplate: '',   // 승인 후 예: 'https://kr.trip.com/?allianceid={affiliateId}&sid={subId}'
        flightTemplate: 'https://kr.trip.com/flights/showfarefirst?dcity=icn&acity={tc}&ddate={ddate}&rdate={rdate}&triptype=rt&class=y&quantity=1&locale=ko-KR&curr=KRW',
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
        hotelTemplate: 'https://www.agoda.com/ko-kr/search?city={agoda}&checkIn={ddate}&los={nights}&rooms=1&adults=2&children=0',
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
        flightTemplate: 'https://air-web.myrealtrip.com/results?trip=A.ICN.{mrtKind}.{mrt}.{ddate}/{mrtKind}.{mrt}.A.ICN.{rdate}&adult=1&cabins=ECONOMY&tripType=ROUND_TRIP',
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
    },

    /* 왕복 항공권·숙소 기본 일정 — 다가오는 금요일 출발, 지역별 숙박 수(박).
       중국 1박 3일(금~일, 2박) · 일본·동남아 3박 4일(금~월, 3박) · 유럽 3박 4일(금~월, 3박) */
    tripNights: { china: 2, japan: 3, sea: 3, europe: 3 },

    /* 도시별 공항·아고다 코드 (2026-12-26 확인)
         tc    트립닷컴 왕복 항공권 검색 acity 코드 (IATA 도시·공항 코드)
         mrt   마이리얼트립 항공 검색 trip 코드 (마이리얼트립 도시 코드, 기본 종류 'C')
         mrtKind 마이리얼트립 코드 종류 — 도시 코드 'C'(기본) · 공항 코드 'A'
         agoda 아고다 도시 ID (search?city=)
         label 화면 안내용 공항 이름 — 다른 공항으로 가는 관문 도시는 '경유' 표시
       국내 30도시는 왕복 항공권 링크를 만들지 않고 아고다 도시 ID만 둔다. */
    airports: {
      china: {
        shanghai: { tc: 'SHA', mrt: 'SHA', agoda: 3987, label: '상하이(SHA)' },
        beijing: { tc: 'BJS', mrt: 'BJS', agoda: 1569, label: '베이징(BJS)' },
        hongkong: { tc: 'HKG', mrt: 'HKG', agoda: 16808, label: '홍콩(HKG)' },
        macau: { tc: 'MFM', mrt: 'MFM', agoda: 21397, label: '마카오(MFM)' },
        guangzhou: { tc: 'CAN', mrt: 'CAN', agoda: 10112, label: '광저우(CAN)' },
        shenzhen: { tc: 'SZX', mrt: 'SZX', agoda: 12333, label: '선전(SZX)' },
        chengdu: { tc: 'CTU', mrt: 'CTU', agoda: 4729, label: '청두(CTU)' },
        chongqing: { tc: 'CKG', mrt: 'CKG', agoda: 10084, label: '충칭(CKG)' },
        hangzhou: { tc: 'HGH', mrt: 'HGH', agoda: 14892, label: '항저우(HGH)' },
        suzhou: { tc: 'SHA', mrt: 'SHA', agoda: 6343, label: '상하이(SHA) 경유' },
        xian: { tc: 'SIA', mrt: 'SIA', agoda: 15947, label: '시안(SIA)' },
        nanjing: { tc: 'NKG', mrt: 'NKG', agoda: 7875, label: '난징(NKG)' },
        qingdao: { tc: 'TAO', mrt: 'TAO', agoda: 12411, label: '칭다오(TAO)' },
        xiamen: { tc: 'XMN', mrt: 'XMN', agoda: 4191, label: '샤먼(XMN)' },
        tianjin: { tc: 'TSN', mrt: 'TSN', agoda: 13259, label: '톈진(TSN)' },
        dalian: { tc: 'DLC', mrt: 'DLC', agoda: 79620, label: '다롄(DLC)' },
        shenyang: { tc: 'SHE', mrt: 'SHE', agoda: 3829, label: '선양(SHE)' },
        changchun: { tc: 'CGQ', mrt: 'CGQ', agoda: 4980, label: '창춘(CGQ)' },
        harbin: { tc: 'HRB', mrt: 'HRB', agoda: 2772, label: '하얼빈(HRB)' },
        yantai: { tc: 'YNT', mrt: 'YNT', agoda: 79639, label: '옌타이(YNT)' },
        jinan: { tc: 'TNA', mrt: 'TNA', agoda: 8430, label: '지난(TNA)' },
        weihai: { tc: 'WEH', mrt: 'WEH', agoda: 79638, label: '웨이하이(WEH)' },
        zhengzhou: { tc: 'CGO', mrt: 'CGO', agoda: 9473, label: '정저우(CGO)' },
        luoyang: { tc: 'LYA', mrt: 'LYA', agoda: 21711, label: '뤄양(LYA)' },
        kaifeng: { tc: 'CGO', mrt: 'CGO', agoda: 79749, label: '정저우(CGO) 경유' },
        wuhan: { tc: 'WUH', mrt: 'WUH', agoda: 5818, label: '우한(WUH)' },
        changsha: { tc: 'CSX', mrt: 'CSX', agoda: 79709, label: '창사(CSX)' },
        zhangjiajie: { tc: 'DYG', mrt: 'DYG', agoda: 79797, label: '장자제(DYG)' }
      },
      japan: {
        tokyo: { tc: 'TYO', mrt: 'TYO', agoda: 5085, label: '도쿄(TYO)' },
        osaka: { tc: 'OSA', mrt: 'OSA', agoda: 9590, label: '오사카(OSA)' },
        yokohama: { tc: 'TYO', mrt: 'TYO', agoda: 4590, label: '도쿄(TYO) 경유' },
        nagoya: { tc: 'NGO', mrt: 'NGO', agoda: 13740, label: '나고야(NGO)' },
        sapporo: { tc: 'SPK', mrt: 'SPK', agoda: 3435, label: '삿포로(SPK)' },
        fukuoka: { tc: 'FUK', mrt: 'FUK', agoda: 16527, label: '후쿠오카(FUK)' },
        kawasaki: { tc: 'TYO', mrt: 'TYO', agoda: 4590, label: '도쿄(TYO) 경유' },
        kobe: { tc: 'OSA', mrt: 'OSA', agoda: 5235, label: '오사카(OSA) 경유' },
        kyoto: { tc: 'OSA', mrt: 'OSA', agoda: 1784, label: '오사카(OSA) 경유' },
        saitama: { tc: 'TYO', mrt: 'TYO', agoda: 18827, label: '도쿄(TYO) 경유' },
        hiroshima: { tc: 'OSA', mrt: 'OSA', agoda: 10554, label: '오사카(OSA) 경유' },
        sendai: { tc: 'TYO', mrt: 'TYO', agoda: 10345, label: '도쿄(TYO) 경유' },
        chiba: { tc: 'TYO', mrt: 'TYO', agoda: 5375, label: '도쿄(TYO) 경유' },
        kitakyushu: { tc: 'KKJ', mrt: 'KKJ', agoda: 88744, label: '기타큐슈(KKJ)' },
        sakai: { tc: 'OSA', mrt: 'OSA', agoda: 108142, label: '오사카(OSA) 경유' },
        hamamatsu: { tc: 'TYO', mrt: 'TYO', agoda: 108342, label: '도쿄(TYO) 경유' },
        niigata: { tc: 'TYO', mrt: 'TYO', agoda: 9732, label: '도쿄(TYO) 경유' },
        kumamoto: { tc: 'KMJ', mrt: 'KMJ', agoda: 1568, label: '구마모토(KMJ)' },
        sagamihara: { tc: 'TYO', mrt: 'TYO', agoda: 107319, label: '도쿄(TYO) 경유' },
        okayama: { tc: 'OSA', mrt: 'OSA', agoda: 4280, label: '오사카(OSA) 경유' },
        shizuoka: { tc: 'TYO', mrt: 'TYO', agoda: 57, label: '도쿄(TYO) 경유' },
        funabashi: { tc: 'TYO', mrt: 'TYO', agoda: 106317, label: '도쿄(TYO) 경유' },
        kawaguchi: { tc: 'TYO', mrt: 'TYO', agoda: 108213, label: '도쿄(TYO) 경유' }
      },
      sea: {
        danang: { tc: 'DAD', mrt: 'DAD', agoda: 16440, label: '다낭(DAD)' },
        nhatrang: { tc: 'CXR', mrt: 'NHA', agoda: 2679, label: '깜라인(CXR)' },
        phuquoc: { tc: 'PQC', mrt: 'PQC', agoda: 17188, label: '푸꾸옥(PQC)' },
        hanoi: { tc: 'HAN', mrt: 'HAN', agoda: 2758, label: '하노이(HAN)' },
        hochiminh: { tc: 'SGN', mrt: 'SGN', agoda: 13170, label: '호찌민(SGN)' },
        bangkok: { tc: 'BKK', mrt: 'BKK', agoda: 9395, label: '방콕(BKK)' },
        chiangmai: { tc: 'CNX', mrt: 'CNX', agoda: 7401, label: '치앙마이(CNX)' },
        phuket: { tc: 'HKT', mrt: 'HKT', agoda: 16056, label: '푸껫(HKT)' },
        pattaya: { tc: 'BKK', mrt: 'BKK', agoda: 8584, label: '방콕(BKK) 경유' },
        taipei: { tc: 'TPE', mrt: 'TPE', agoda: 4951, label: '타이베이(TPE)' },
        kaohsiung: { tc: 'KHH', mrt: 'KHH', agoda: 756, label: '가오슝(KHH)' },
        taichung: { tc: 'RMQ', mrt: 'RMQ', agoda: 12080, label: '타이중(RMQ)' },
        cebu: { tc: 'CEB', mrt: 'CEB', agoda: 4001, label: '세부(CEB)' },
        boracay: { tc: 'KLO', mrt: 'KLO', agoda: 15903, label: '칼리보(KLO)' },
        bohol: { tc: 'TAG', mrt: 'TAG', agoda: 16429, label: '팡라오(TAG)' },
        manila: { tc: 'MNL', mrt: 'MNL', agoda: 1622, label: '마닐라(MNL)' },
        clark: { tc: 'CRK', mrt: 'CRK', mrtKind: 'A', agoda: 18875, label: '클락(CRK)' },
        bali: { tc: 'DPS', mrt: 'DPS', agoda: 17193, label: '덴파사르(DPS)' },
        singapore: { tc: 'SIN', mrt: 'SIN', agoda: 4064, label: '싱가포르(SIN)' },
        kotakinabalu: { tc: 'BKI', mrt: 'BKI', agoda: 5070, label: '코타키나발루(BKI)' },
        kualalumpur: { tc: 'KUL', mrt: 'KUL', agoda: 14524, label: '쿠알라룸푸르(KUL)' },
        vientiane: { tc: 'VTE', mrt: 'VTE', agoda: 10871, label: '비엔티안(VTE)' },
        siemreap: { tc: 'SAI', mrt: 'SAI', agoda: 16917, label: '씨엠립(SAI)' },
        guam: { tc: 'GUM', mrt: 'GUM', agoda: 6126, label: '괌(GUM)' },
        saipan: { tc: 'SPN', mrt: 'SPN', agoda: 16932, label: '사이판(SPN)' }
      },
      europe: {
        paris: { tc: 'CDG', mrt: 'PAR', agoda: 15470, label: '파리(CDG)' },
        london: { tc: 'LHR', mrt: 'LON', agoda: 233, label: '런던(LHR)' },
        barcelona: { tc: 'BCN', mrt: 'BCN', agoda: 2002, label: '바르셀로나(BCN)' },
        rome: { tc: 'FCO', mrt: 'ROM', agoda: 16594, label: '로마(FCO)' },
        prague: { tc: 'PRG', mrt: 'PRG', agoda: 15977, label: '프라하(PRG)' },
        madrid: { tc: 'MAD', mrt: 'MAD', agoda: 5531, label: '마드리드(MAD)' },
        milan: { tc: 'MXP', mrt: 'MIL', agoda: 16585, label: '밀라노(MXP)' },
        amsterdam: { tc: 'AMS', mrt: 'AMS', agoda: 13868, label: '암스테르담(AMS)' },
        munich: { tc: 'MUC', mrt: 'MUC', agoda: 16017, label: '뮌헨(MUC)' },
        zurich: { tc: 'ZRH', mrt: 'ZRH', agoda: 16462, label: '취리히(ZRH)' },
        vienna: { tc: 'VIE', mrt: 'VIE', agoda: 16582, label: '비엔나(VIE)' },
        istanbul: { tc: 'IST', mrt: 'IST', agoda: 14932, label: '이스탄불(IST)' },
        lisbon: { tc: 'LIS', mrt: 'LIS', agoda: 16364, label: '리스본(LIS)' },
        athens: { tc: 'ATH', mrt: 'ATH', agoda: 16571, label: '아테네(ATH)' },
        dubrovnik: { tc: 'DBV', mrt: 'DBV', agoda: 4839, label: '두브로브니크(DBV)' },
        berlin: { tc: 'BER', mrt: 'BER', agoda: 2366, label: '베를린(BER)' },
        copenhagen: { tc: 'CPH', mrt: 'CPH', agoda: 16480, label: '코펜하겐(CPH)' },
        stockholm: { tc: 'ARN', mrt: 'STO', agoda: 1618, label: '스톡홀름(ARN)' },
        oslo: { tc: 'OSL', mrt: 'OSL', agoda: 12746, label: '오슬로(OSL)' },
        reykjavik: { tc: 'KEF', mrt: 'REK', agoda: 13864, label: '케플라비크(KEF)' }
      },
      korea: {
        seoul: { agoda: 14690 },
        incheon: { agoda: 17234 },
        gapyeong: { agoda: 212458 },
        paju: { agoda: 19997 },
        suwon: { agoda: 3818 },
        gangneung: { agoda: 19041 },
        sokcho: { agoda: 17236 },
        chuncheon: { agoda: 17829 },
        pyeongchang: { agoda: 17235 },
        yangyang: { agoda: 281124 },
        jeongseon: { agoda: 212719 },
        danyang: { agoda: 212373 },
        taean: { agoda: 181896 },
        boryeong: { agoda: 212243 },
        buyeo: { agoda: 212274 },
        jeonju: { agoda: 17831 },
        gunsan: { agoda: 212538 },
        yeosu: { agoda: 213193 },
        suncheon: { agoda: 181790 },
        damyang: { agoda: 212361 },
        mokpo: { agoda: 18093 },
        busan: { agoda: 17172 },
        gyeongju: { agoda: 17179 },
        pohang: { agoda: 106064 },
        geoje: { agoda: 212469 },
        tongyeong: { agoda: 213092 },
        namhae: { agoda: 177241 },
        andong: { agoda: 256452 },
        daegu: { agoda: 17232 },
        jeju: { agoda: 16901 }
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

  /* ---------- 다가오는 금요일 주말 일정 ---------- */
  var WEEK = ['일', '월', '화', '수', '목', '금', '토'];
  var pad2 = function (n) { return (n < 10 ? '0' : '') + n; };
  var isoDate = function (d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); };

  function kstToday() {
    var now = new Date();
    // 기기 시간대와 상관없이 한국 시각(KST, UTC+9)의 날짜를 쓴다
    return new Date(now.getTime() + now.getTimezoneOffset() * 60000 + 9 * 3600000);
  }

  /* 다가오는 금요일(오늘이 금요일이면 다음 주 금요일) 출발 → nights 박 뒤 귀국 */
  function tripWindow(country, nightsOpt, base) {
    var nights = typeof nightsOpt === 'number' && nightsOpt > 0
      ? Math.round(nightsOpt)
      : (CONFIG.tripNights[country] || 3);
    var t = base || kstToday();
    var ahead = (5 - t.getDay() + 7) % 7;
    if (ahead === 0) ahead = 7;
    var out = new Date(t.getFullYear(), t.getMonth(), t.getDate() + ahead);
    var back = new Date(out.getFullYear(), out.getMonth(), out.getDate() + nights);
    var a = out.getFullYear() + '.' + (out.getMonth() + 1) + '.' + out.getDate() + '(' + WEEK[out.getDay()] + ')';
    var b = (back.getFullYear() !== out.getFullYear() ? back.getFullYear() + '.' : '') +
      (back.getMonth() + 1) + '.' + back.getDate() + '(' + WEEK[back.getDay()] + ')';
    return {
      nights: nights,
      out: out,
      back: back,
      ddate: isoDate(out),
      rdate: isoDate(back),
      range: a + '~' + b
    };
  }

  /* 도시의 공항·아고다 코드 — 국가를 안 넘기면 전체 표에서 도시 id 로 찾는다 */
  function findAirport(country, cityId) {
    if (!cityId) return null;
    var table = CONFIG.airports || {};
    if (country && table[country] && table[country][cityId]) return table[country][cityId];
    for (var key in table) {
      if (Object.prototype.hasOwnProperty.call(table, key) && table[key] && table[key][cityId]) return table[key][cityId];
    }
    return null;
  }

  /* 도시 1곳에 대한 제휴(또는 검색) 링크를 만든다.
     opts: { placement, country, nights }
     반환: { url, mode: 'affiliate' | 'search', provider, kind: 'affiliate' | 'flight' | 'hotel' | 'search' | 'home' } 또는 null */
  function buildAffiliateUrl(providerKey, city, opts) {
    var p = CONFIG.affiliates[providerKey];
    if (!p) return null;
    var o = opts || {};
    var name = city && city.name ? city.name : '';
    var country = o.country || '';
    var ap = findAirport(country, city && city.id);
    var trip = tripWindow(country, o.nights);
    var tokens = {
      q: encodeURIComponent(name),
      cityId: city && city.id ? city.id : '',
      affiliateId: p.affiliateId || '',
      subId: p.subId || 'trip-hub',
      placement: o.placement || 'detail',
      tc: ap && ap.tc ? String(ap.tc).toLowerCase() : '',
      mrt: ap && ap.mrt ? ap.mrt : '',
      mrtKind: (ap && ap.mrtKind) || 'C',
      agoda: ap && ap.agoda ? String(ap.agoda) : '',
      ddate: trip.ddate,
      rdate: trip.rdate,
      nights: String(trip.nights)
    };
    if (p.enabled && p.affiliateId && p.linkTemplate) {
      return { url: fill(p.linkTemplate, tokens), mode: 'affiliate', provider: providerKey, kind: 'affiliate' };
    }
    // 도시 코드가 있으면 그 도시의 검색 결과 화면으로 (왕복 항공권 → 숙소 → 통합 검색 → 첫 화면)
    if (p.flightTemplate && tokens.tc) {
      return { url: fill(p.flightTemplate, tokens), mode: 'search', provider: providerKey, kind: 'flight' };
    }
    if (p.hotelTemplate && tokens.agoda) {
      return { url: fill(p.hotelTemplate, tokens), mode: 'search', provider: providerKey, kind: 'hotel' };
    }
    if (p.searchTemplate) {
      return { url: fill(p.searchTemplate, tokens), mode: 'search', provider: providerKey, kind: 'search' };
    }
    if (p.searchUrl) {
      return { url: p.searchUrl, mode: 'search', provider: providerKey, kind: 'home' };
    }
    return null;
  }

  /* 버튼 작은 글씨(무엇을 검색하는지) */
  function kindLabel(providerKey, city, opts) {
    var p = CONFIG.affiliates[providerKey];
    if (!p) return '';
    var o = opts || {};
    var ap = findAirport(o.country || '', city && city.id);
    if (!ap) return p.kind;
    if (p.flightTemplate && ap.tc) return '왕복 항공권';
    if (p.hotelTemplate && ap.agoda) return '숙소 검색';
    return p.kind;
  }

  /* 예약 카드 아래 한 줄 — 어떤 공항·날짜로 열리는지 */
  function bookingMeta(city, opts) {
    var o = opts || {};
    var ap = findAirport(o.country || '', city && city.id);
    if (!ap) return '';
    var trip = tripWindow(o.country || '', o.nights);
    if (ap.tc && ap.label) {
      return '왕복 항공권 기준: 인천 ↔ ' + ap.label + ' · ' + trip.range + ' (' + trip.nights + '박) · 날짜·공항은 사이트에서 바꿀 수 있어요';
    }
    if (ap.agoda) {
      return '숙소 검색 기준: ' + trip.range + ' (' + trip.nights + '박) · 날짜는 사이트에서 바꿀 수 있어요';
    }
    return '';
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
    var opts = { placement: 'detail', country: country };
    for (var i = 0; i < order.length; i++) {
      var key = order[i];
      var link = buildAffiliateUrl(key, city, opts);
      if (!link) continue;
      var p = CONFIG.affiliates[key];
      if (link.mode === 'affiliate') hasAffiliate = true;
      buttons.push(
        '<a class="hub-aff-btn" href="' + esc(link.url) + '" target="_blank" rel="' +
        (link.mode === 'affiliate' ? 'noopener sponsored' : 'noopener') +
        '" data-hub-event="affiliate_click" data-provider="' + esc(key) +
        '" data-mode="' + esc(link.mode) + '" data-link="' + esc(link.kind) +
        '" data-country="' + esc(country) + '" data-city="' + esc(city.id) + '" data-placement="detail">' +
        '<b>' + esc(p.label) + '</b><small>' + esc(kindLabel(key, city, opts)) + '</small><span aria-hidden="true">↗</span></a>'
      );
    }

    var note = hasAffiliate
      ? '이 링크는 제휴 링크예요. 링크를 통해 예약하면 운영자에게 일부 수수료가 지급될 수 있으며, 예약 가격은 같아요.'
      : '선택한 도시의 왕복 항공권·숙소·액티비티 검색 화면으로 바로 이동해요.';
    var meta = bookingMeta(city, opts);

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
        '<div class="hub-aff-grid">' + buttons.join('') + '</div>' +
        (meta ? '<p class="hub-aff-meta">' + esc(meta) + '</p>' : '') + '</section>';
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
      params.link = el.getAttribute('data-link') || '';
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
    kindLabel: kindLabel,
    bookingMeta: bookingMeta,
    tripWindow: tripWindow,
    detailExtras: detailExtras,
    onCityDetail: onCityDetail,
    track: track,
    mountAds: mountAds
  };
  window.buildAffiliateUrl = buildAffiliateUrl;
})();
