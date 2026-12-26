# APICK Web Data

**Firecrawl and Jina compatible page collection: markdown, site maps, batch jobs and change detection.**

한국형 Firecrawl·Jina 대체. 페이지를 Markdown·JSON 으로 정리하고, 사이트맵·여러 URL 일괄 처리·변경 감지·가격 추적을 제공합니다.

- Endpoint: `https://apick.app/mcp/web-data` (Streamable HTTP)
- Registry: `app.apick/web-data`
- Tools: **28**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-web-data https://apick.app/mcp/web-data \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-web-data": {
      "url": "https://apick.app/mcp/web-data",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 28개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `web_scrape` | 웹페이지 본문 추출(Markdown·JSON) | 한 URL의 화면에 보이는 내용 전체를 Markdown·텍스트·링크·메타데이터·표·폼·섹션으로 돌려줍니다. 자바스크립트로 그리는 화면은 브라우저로 2단계 렌더링합니다. 웹페이지, Markdown, 본문 추출, AI 학습, 웹 데이터 API. | read |
| `web_reader` | URL 리더(Jina 호환) | URL | read |
| `web_map` | 사이트 URL 지도 | robots.txt·sitemap | read |
| `web_links` | 페이지 링크 추출 | 한 페이지의 링크를 절대 주소·표시 글자·rel·내부/외부·다음 페이지 여부와 함께 돌려줍니다. 같은 사이트만 고를 수 있습니다. 링크 추출, 내부 링크, 사이트 분석. | read |
| `web_metadata` | 페이지 메타데이터 | 제목·설명·OG·Twitter·canonical·hreflang·RSS/Atom 피드·JSON-LD 요약·언어·응답 상태를 한 번에 돌려줍니다. 메타데이터, OG, JSON-LD, SEO. | read |
| `web_sitemap` | 사이트맵 URL 목록 | robots.txt | read |
| `web_parse_pdf` | PDF 텍스트 추출 | PDF URL | read |
| `web_diff` | 페이지 변경 감지 | 이전 스냅샷과 현재 페이지를 비교해 바뀐 줄·섹션·이미지·링크를 돌려줍니다. 변경 감지, diff, 모니터링, 웹 데이터 API. | read |
| `web_extract` | 구조화 데이터 추출 | 선택자(schema) 또는 프롬프트·스키마 설명으로 페이지에서 원하는 값만 뽑습니다. URLs 여러 개와 웹검색 기반 추출도 요청 안에서 처리합니다. 구조화 추출, 선택자, 프롬프트 추출, JSON-LD, 웹 데이터 API. | read |
| `web_site_search` | 사이트 내 검색 | 사이트맵·링크에서 검색어가 들어간 URL을 찾아 상위 몇 건의 본문을 가져옵니다. 사이트 검색, 본문, 웹 데이터 API. | read |
| `web_search` | 한국형 웹 검색 | 네이버·다음·구글에서 검색해 제목·링크·스니펫을 요청 안에서 바로 돌려줍니다. 검색, 네이버, 다음, 구글, 웹 검색 API. | read |
| `web_crawl` | 사이트 전체 페이지 탐색 | 한 사이트를 깊이·페이지 수 조건으로 따라가며 본문을 요청 안에서 모읍니다. 전체 탐색, 넓이 우선, 대량 페이지, 웹 데이터 API. | read |
| `web_batch_scrape` | 여러 URL 한 번에 | 최대 50개 URL의 본문을 요청 안에서 한 번에 모읍니다. 배치, 대량 페이지, 웹 데이터 API. | read |
| `web_llmstxt` | llms.txt 생성 | 사이트의 주요 페이지를 읽어 AI 에이전트용 llms.txt(목록)와 llms-full.txt(본문 전체)를 만들어 줍니다. llms.txt, AI 검색 최적화, 사이트 요약, 웹 데이터 API. | read |
| `web_research` | 딥 리서치(근거 링크 포함 종합 답변) | 질문 하나로 웹을 검색하고 상위 페이지를 읽은 뒤, 근거 번호를 단 종합 답변을 돌려줍니다. 딥 리서치, 요약, AI 에이전트, 웹 데이터 API. | read |
| `price_watch` | 가격 변동 감지 | 상품 페이지에서 가격을 뽑아 이전 값과 비교합니다. 셀렉터를 주면 그 값을, 없으면 JSON-LD·본문 패턴을 씁니다. 가격 추적, 경쟁사, 셀러. | read |
| `naver_rank` | 네이버 검색 순위 | 네이버 검색 결과 상위 노출(제목·링크·요약)을 돌려줍니다. 네이버, 순위, SEO. | read |
| `job_postings` | 채용공고 검색 | 국내 채용공고를 검색해 기업·직무·지역·마감일을 돌려줍니다. 채용, 리드, 영업. | read |
| `hiring_signal` | 채용 증가 신호 | 기업별 채용공고 수와 직무 분포로 성장 신호를 계산합니다. 채용, 성장 신호, 리드. | read |
| `subsidy_program` | 정부 지원사업 공고 | 키워드로 정부·지자체 지원사업 공고를 찾아 제목·기관·기간·링크를 돌려줍니다. 지원사업, 정부, 컨설팅. | read |
| `company_news` | 기업 뉴스 조회 | 기업명으로 최근 뉴스를 모아 제목·날짜·언론사·링크를 돌려줍니다. 뉴스, 기업, 모니터링. | read |
| `used_car_price` | 중고차 시세 | 차종 이름으로 중고차 매물의 판매 희망가·연식·등급·주행거리와 평균·중앙값을 돌려줍니다. 국산차·수입차·승합차·화물차를 연식·등급·주행거리·가격·연료·지역으로 좁혀 볼 수 있습니다. 중고차, 시세, 매물, 화물차, 수입차. | read |
| `car_market_trend` | 차종별 시세 추이 | 차종별로 매물의 판매 희망가를 가격대와 연식별로 나눠 분포와 최저·최고·평균·중앙값을 계산합니다. 연식·등급·주행거리·연료·지역으로 좁힐 수 있습니다. 중고차, 추이, 시세, 연식별 시세. | read |
| `apt_school` | 학교 기본정보·위치 조회 | 학교명(최대 10개)으로 학교 기본정보(주소·전화·홈페이지·설립 구분)를 돌려줍니다. 기본정보를 일시적으로 받지 못하면 주소·좌표만 대신 돌려줍니다. 통학구역·배정 정보는 포함하지 않습니다. 학군, 학교, 부동산. | read |
| `commercial_zone` | 상권 업종 분석 | 반경 내 점포 수와 업종 밀집도, 단위 면적당 점포 밀도를 공개 상가업소 목록으로 계산합니다. 상권, 업종, 창업. | read |
| `auction_insight` | 경매 수익성 분석 | 경매 물건의 감정가·최저입찰가·유찰 횟수에 같은 지역 낙찰가율을 적용해 예상 낙찰가와 최저가 대비 격차를 계산합니다. 경매, 수익성, 투자. | read |
| `realestate_news` | 지역 부동산 뉴스 | 지역·정책 키워드로 최근 부동산 뉴스를 모읍니다. 부동산, 뉴스, 정책. | read |
| `web_page_diff_check` | 웹 페이지 변경 확인 | Check whether a web page changed compared with a previously seen text snapshot. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
