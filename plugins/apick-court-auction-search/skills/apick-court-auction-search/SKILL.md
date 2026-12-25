---
name: apick-court-auction-search
description: "법원·용도·지역·매각기일·최저매각가격 조건으로 전국 입찰 예정 경매 물건 목록을 찾습니다. 조건은 모두 선택이며 한 번에 최대 100건(page_size), 매각기일 순입니다. 조건에 맞는 물건이 없으면 total 0 으로 응답하며 정상 조회로 과금됩니다. 사건 상세는 court_auction 으로 사건번호와 법원(courtCode)을 보내 받습니다. Use when the user asks for: 법원 경매 목록 검색, court auction search. (APICK MCP: Search upcoming Korean court auction items by court, property kind, region, sale date and..)"
---

# APICK 법원 경매 목록 검색

법원·용도·지역·매각기일·최저매각가격 조건으로 전국 입찰 예정 경매 물건 목록을 찾습니다. 조건은 모두 선택이며 한 번에 최대 100건(page_size), 매각기일 순입니다. 조건에 맞는 물건이 없으면 total 0 으로 응답하며 정상 조회로 과금됩니다. 사건 상세는 court_auction 으로 사건번호와 법원(courtCode)을 보내 받습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-court-auction-search https://apick.app/mcp/court-auction-search \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `court_auction_search`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `court_auction_search` — 법원 경매 목록 검색

## 입력과 호출 예시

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

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
