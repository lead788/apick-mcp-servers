---
name: apick-court-auction
description: "법원 경매 물건 상세·목록 검색, 주소 역조회, 예상 낙찰가·통계·시세·권리관계 요약, AI 분석·입찰가 계산·대량 분석·고객 브리핑·맞춤 추천·물건 비교·수익형 투자 분석·시장 리포트와 신규·변경 피드를 조회합니다. Use when the user asks for: 법원경매, 경매물건, 경매검색, 경매변경, 낙찰가, 권리관계, 경매추천, 경매비교, 경매투자, 시장리포트. (APICK MCP: Korean court auction listings, search and new or changed item feeds)"
---

# APICK Court Auction

법원 경매 물건 상세·목록 검색, 주소 역조회, 예상 낙찰가·통계·시세·권리관계 요약, AI 분석·입찰가 계산·대량 분석·고객 브리핑·맞춤 추천·물건 비교·수익형 투자 분석·시장 리포트와 신규·변경 피드를 조회합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-court-auction https://apick.app/mcp/court-auction \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `court_auction`, `court_auction_search`, `court_auction_changes`, `court_auction_address`, `court_auction_estimate`, `court_auction_stats` 외 17개.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `court_auction` — 법원 경매 사건 조회
- `court_auction_search` — 법원 경매 목록 검색
- `court_auction_changes` — 법원 경매 신규·변경 피드
- `court_auction_address` — 법원 경매 주소 역조회
- `court_auction_estimate` — 법원 경매 예상 낙찰가
- `court_auction_stats` — 법원 경매 지역·용도 통계
- `court_auction_market` — 법원 경매 시세 비교
- `court_auction_rights` — 법원 경매 권리관계 요약
- `court_auction_report` — 법원 경매 종합 보고서
- `court_auction_ai` — 법원 경매 AI 분석
- `court_auction_bid_calc` — 법원 경매 입찰가 계산
- `court_auction_batch` — 법원 경매 대량 일괄 분석
- `court_auction_brief` — 법원 경매 고객 브리핑
- `court_auction_recommend` — 법원 경매 조건 맞춤 추천
- `court_auction_compare` — 법원 경매 물건 비교 분석
- `court_auction_investment` — 법원 경매 수익형 투자·대출 분석
- `court_auction_market_report` — 법원 경매 시장 리포트
- `court_auction_photos` — 법원 경매 물건 사진
- `court_auction_jobs_status` — 법원 경매 사진 작업 상태
- `court_auction_docs` — 법원 경매 문서
- `court_auction_docs_status` — 법원 경매 문서 작업 상태
- `court_auction_appraisal` — 법원 경매 감정평가서
- `court_auction_appraisal_status` — 법원 경매 감정평가서 작업 상태

## 입력과 호출 예시

### `court_auction` — 법원 경매 사건 조회

Look up a Korean court auction case by case number and court. 법원 경매 사건번호와 법원(이름·코드)으로 사건 기본정보·매각기일·감정평가액·최저매각가격·진행상태를 조회합니다. 사건이 없으면 오류가 아니라 result 0·count 0 으로 응답하며, 과금되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `case_no` | string | 필수 | 사건번호 (예: 2024타경12345) — 연도·사건부호·번호 |
| `court` | string | 필수 | 법원 이름 또는 법원 코드 (예: 서울중앙지방법원) |
| `detail` | string | 선택 | true 이면 물건 하나의 상세(회차별 최저가·매각결정기일·목적물별 감정가·층별 구조·제시외 건물·감정평가 요점·최선순위 설정 등)를 items[].detail 로 함께 받음 |
| `item_no` | integer | 선택 | detail 로 상세를 받을 물건 번호(1 이상, 생략하면 첫 물건) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/court_auction \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"case_no":"<case_no>","court":"<court>"}'
```

### `court_auction_search` — 법원 경매 목록 검색

Search upcoming and past Korean court auction items by case number, court, property kind, region, sale date and minimum bid price. 법원·용도·지역·매각기일·최저매각가격 조건으로 전국 경매 물건 목록을 찾습니다. status 로 지난 물건도 찾습니다. 조건은 모두 선택이며 한 번에 최대 100건(page_size), 매각기일 순입니다. 조건에 맞는 물건이 없으면 total 0 으로 응답하며 과금되지 않습니다. 항목 address·propertyKind·failedCount 는 사건 단위 요약이고, 목적물 1개 물건은 detailAddress·partKinds 가 정확한 물건별 값이며 목적물 구성은 parts 에 있습니다. 사건 상세는 court_auction 으로 사건번호와 법원(courtCode)을 보내 받습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `court` | string | 선택 | 법원 이름(앞부분 가능, 예: 서울중앙) 또는 법원 코드. 생략하면 전국 |
| `case_no` | string | 선택 | 사건번호 (예: 2024타경12345). status 를 생략하면 지난 사건까지 찾음 |
| `kind` | string | 선택 | 용도: 토지·건물·차량, 또는 용도 이름에 포함된 글자(아파트·오피스텔·다세대·전답·임야·상가 등) |
| `sido` | string | 선택 | 시도 (예: 서울특별시, 서울, 경기도) |
| `sigungu` | string | 선택 | 시군구 (예: 강남구, 평택시) |
| `keyword` | string | 선택 | 매각물건명세서·현황조사서에 든 권리·물건 용어 (2~50자, 예: 유치권, 법정지상권). 이름·번호는 받지 않음. 문서를 확보한 물건만 찾음 |
| `sale_date_from` | string | 선택 | 매각기일 시작일 YYYY-MM-DD. status 가 bidding 이고 둘 다 생략하면 오늘 이후 |
| `sale_date_to` | string | 선택 | 매각기일 종료일 YYYY-MM-DD |
| `min_price_from` | integer | 선택 | 최저매각가격 하한(원) |
| `min_price_to` | integer | 선택 | 최저매각가격 상한(원) |
| `status` | string | 선택 | bidding 입찰 예정(기본), all 지난 물건까지 전부, ended 지난 물건만, sold·failed 가장 최근 기일에 매각·유찰된 물건(결과는 매각기일 다음날부터 최대 7일 동안만 제공) |
| `page` | integer | 선택 | 쪽 번호 (기본 1, 최대 200) |
| `page_size` | integer | 선택 | 한 쪽 건수 (기본 50, 최대 100) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/court_auction_search \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `court_auction_changes` — 법원 경매 신규·변경 피드

Get Korean court auction items that are new or changed since a given time, in change order. 지정한 시각(since) 이후 새로 올라오거나 매각기일·최저매각가격·매각결과가 바뀐 법원 경매 물건을 변경 기록 순서로 받습니다. 다음 호출은 응답의 next_cursor 를 보내면 중복·누락이 없습니다. 한 번에 최대 500건(limit)이며 변경이 없으면 빈 목록으로 응답하고 정상 조회로 과금됩니다. 매각·유찰 결과는 매각기일 다음날부터 최대 7일 동안만 제공됩니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `since` | string | 선택 | 이 시각 이후의 변경 (ISO 시각 예: 2026-12-01T00:00:00+09:00, 시간대를 생략하면 한국 시간). next_cursor 가 있으면 무시, 둘 다 없으면 최근 24시간 |
| `next_cursor` | string | 선택 | 이전 응답의 next_cursor. 이어서 받을 때 그대로 보냅니다 |
| `limit` | integer | 선택 | 한 번에 받을 건수 (기본 100, 최대 500) |
| `court` | string | 선택 | 법원 이름(앞부분 가능) 또는 법원 코드. 생략하면 전국 |
| `kind` | string | 선택 | 용도: 토지·건물·차량, 또는 용도 이름에 포함된 글자(아파트·오피스텔 등) |
| `change_type` | string | 선택 | 변경 종류. 생략하면 전체 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/court_auction_changes \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `court_auction_address` — 법원 경매 주소 역조회

Find Korean court auction items by address. 주소(도로명·지번)로 전국 법원 경매 물건을 찾습니다. 사건번호를 몰라도 주소만으로 사건·물건·매각기일·감정가·최저가를 확인합니다. 정확 일치가 없으면 일부가 겹치는 후보를 점수순으로 돌려줍니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `address` | string | 필수 | 지번 또는 도로명 주소 (예: 서울특별시 강서구 등촌동 123-4) |
| `status` | string | 선택 | live 입찰 예정(기본), all 목록에서 사라진 물건 포함 |
| `limit` | integer | 선택 | 후보 건수 (기본 20, 최대 50) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/court_auction_address \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"address":"<address>"}'
```

### `court_auction_estimate` — 법원 경매 예상 낙찰가

Estimate the likely winning bid range from appraisal price, failed count and comparable court auction sales. 감정가·최저가·유찰 횟수가 같은 용도·지역의 과거 매각 표본으로 예상 낙찰가 범위와 낙찰 확률을 계산합니다. 표본이 10건 미만이면 값을 만들지 않고 무과금 오류로 응답합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `court` | string | 선택 | 법원 이름(앞부분 가능) 또는 법원 코드 |
| `case_no` | string | 선택 | 사건번호 (예: 2024타경12345) |
| `item_no` | integer | 선택 | 물건 번호. 생략하면 첫 물건 |
| `address` | string | 선택 | 주소로 찾을 때. court·case_no 대신 사용 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/court_auction_estimate \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `court_auction_stats` — 법원 경매 지역·용도 통계

Aggregate Korean court auction sale rate, failed rate and bid ratio by region, property kind and period. 기간·지역·용도별 매각 건수·유찰 건수·낙찰률·낙찰가율·평균 유찰 횟수를 집계합니다. 매각·유찰 결과가 있는 물건만 표본으로 씁니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `sido` | string | 선택 | 시도 (예: 서울특별시, 서울, 경기도) |
| `sigungu` | string | 선택 | 시군구 (예: 강남구, 평택시) |
| `kind` | string | 선택 | 용도: 아파트·오피스텔·다세대·전답·임야·상가 등 |
| `period` | integer | 선택 | 최근 며칠 (기본 30, 7~365) |
| `limit` | integer | 선택 | 용도별 그룹 수 (기본 10, 최대 20) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/court_auction_stats \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `court_auction_market` — 법원 경매 시세 비교

Compare a court auction appraisal and minimum price with recent real transaction medians in the same district and property type. 같은 시군구·유형의 최근 실거래 중위 금액과 감정가·최저가를 비교합니다. 경매 색인에 면적이 없어 총 거래금액 기준이며 면적 보정은 하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `court` | string | 선택 | 법원 이름 또는 법원 코드 |
| `case_no` | string | 선택 | 사건번호 |
| `item_no` | integer | 선택 | 물건 번호 |
| `address` | string | 선택 | 주소로 찾을 때 |
| `lawd_cd` | string | 선택 | 법정동코드 앞 5자리. 생략하면 주소로 찾습니다 |
| `property_type` | string | 선택 | 실거래 유형 (기본 용도에서 추정) |
| `deal_ymd` | string | 선택 | 계약년월 YYYYMM. 생략하면 지난달 |
| `months` | integer | 선택 | 조회 개월 수 (기본 1, 최대 3) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/court_auction_market \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `court_auction_rights` — 법원 경매 권리관계 요약

Summarize Korean court auction distribution claims, interested persons, related cases and risk signals. 배당요구·이해관계인·관련사건·기일을 읽어 공유자·지분, 배당요구, 3회 이상 유찰, 임박한 매각기일을 위험 신호로 요약합니다. 이름·상세주소는 돌려주지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `court` | string | 필수 | 법원 이름(앞부분 가능) 또는 법원 코드 |
| `case_no` | string | 필수 | 사건번호 (예: 2024타경12345) |
| `item_no` | integer | 선택 | 물건 번호. 생략하면 첫 물건 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/court_auction_rights \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"court":"<court>","case_no":"<case_no>"}'
```

나머지 도구의 입력은 `tools/list` 와 연동 가이드를 참고하세요.

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
