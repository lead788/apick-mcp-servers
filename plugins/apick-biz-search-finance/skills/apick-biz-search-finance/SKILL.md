---
name: apick-biz-search-finance
description: "매출액·영업이익·자본금 규모와 상장시장 조건으로 기업을 검색합니다. 조건을 하나 이상 보내야 하며, 여러 조건은 모두 만족하는 사업자만 찾습니다(AND). 결과는 page·per_page·total·total_pages·items[] 로 오고, 상세 정보는 items[].biz_no 로 biz_detail 을 호출합니다. Use when the user asks for: 기업 재무·상장사 검색, biz search finance. (APICK MCP: Search Korean companies by revenue, operating income, capital and listing market.)"
---

# APICK 기업 재무·상장사 검색

매출액·영업이익·자본금 규모와 상장시장 조건으로 기업을 검색합니다. 조건을 하나 이상 보내야 하며, 여러 조건은 모두 만족하는 사업자만 찾습니다(AND). 결과는 page·per_page·total·total_pages·items[] 로 오고, 상세 정보는 items[].biz_no 로 biz_detail 을 호출합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-biz-search-finance https://apick.app/mcp/biz-search-finance \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `biz_search_finance`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `biz_search_finance` — 기업 재무·상장사 검색

## 입력과 호출 예시

### `biz_search_finance` — 기업 재무·상장사 검색

Search Korean companies by revenue, operating income, capital and listing market. 매출액·영업이익·자본금 규모와 상장시장 조건으로 기업을 검색합니다. 조건을 하나 이상 보내야 하며, 여러 조건은 모두 만족하는 사업자만 찾습니다(AND). 결과는 page·per_page·total·total_pages·items[] 로 오고, 상세 정보는 items[].biz_no 로 biz_detail 을 호출합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `keyword` | string | 선택 | 상호명·대표자명·주소·업종 통합 키워드 (예: 강남구 커피) |
| `company_name` | string | 선택 | 회사명(상호) 일부 또는 전체 |
| `ceo_name` | string | 선택 | 대표자명 |
| `biz_no` | string | 선택 | 사업자등록번호 10자리(하이픈 가능) |
| `corp_no` | string | 선택 | 법인등록번호 13자리(하이픈 가능) |
| `sido` | string | 선택 | 시·도 (예: 서울특별시, 경기도) |
| `sigungu` | string | 선택 | 시·군·구 (예: 강남구) |
| `industry` | string | 선택 | 업종명 또는 업종 분류명 (예: 소프트웨어, 요식업) |
| `employees` | string | 선택 | 근로자수 구간 |
| `status` | string | 선택 | 사업자상태 (active 영업·closed 폐업·suspended 휴업) |
| `exclude_status` | string | 선택 | 뺄 상태를 쉼표로 (예: closed,suspended) |
| `sort` | string | 선택 | 정렬 기준 (기본 relevance 관련도) |
| `page` | integer | 선택 | 페이지 번호 (기본 1, 최대 1000) |
| `size` | integer | 선택 | 한 페이지 결과 수 (기본 10, 최대 100) |
| `revenue_min` | number | 선택 | 매출액 하한(원) |
| `revenue_max` | number | 선택 | 매출액 상한(원) |
| `op_income_min` | number | 선택 | 영업이익 하한(원) |
| `capital_min` | number | 선택 | 자본금 하한(원) |
| `listed_market` | string | 선택 | 상장시장 (예: KOSPI, KOSDAQ, KONEX) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/biz_search_finance \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
