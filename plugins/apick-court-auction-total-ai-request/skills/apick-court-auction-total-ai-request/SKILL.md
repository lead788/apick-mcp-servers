---
name: apick-court-auction-total-ai-request
description: "경매 사건(court·case_no·item_no)만 넣으면 목적물 부동산 고유번호로 등기부를 차례로 열람·발급하고 job_id 를 돌려줍니다(부동산등기부등본 옵션). 접수할 때 등기 장수 × 열람 1300P(발급 1700P)와 분석료 150~250P 가 모두 결제되므로 반드시 사용자에게 장수와 금액을 확인한 뒤 호출하세요. include_registry=false 로 이미 가진 등기(registry_job_ids·documents)를 넣으면 등기 비용은 0P입니다. 결과는 court_auction_total_ai_result 로 받습니다. Use when the user asks for: 경매 물건 토탈 권리분석 요청(등기 발급 포함), court auction total ai request. (APICK MCP: Start a full AI rights analysis of a Korean court auction item, including registry retrieval.)"
---

# APICK 경매 물건 토탈 권리분석 요청(등기 발급 포함)

경매 사건(court·case_no·item_no)만 넣으면 목적물 부동산 고유번호로 등기부를 차례로 열람·발급하고 job_id 를 돌려줍니다(부동산등기부등본 옵션). 접수할 때 등기 장수 × 열람 1300P(발급 1700P)와 분석료 150~250P 가 모두 결제되므로 반드시 사용자에게 장수와 금액을 확인한 뒤 호출하세요. include_registry=false 로 이미 가진 등기(registry_job_ids·documents)를 넣으면 등기 비용은 0P입니다. 결과는 court_auction_total_ai_result 로 받습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-court-auction-total-ai-request https://apick.app/mcp/court-auction-total-ai-request \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `court_auction_total_ai_request`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `court_auction_total_ai_request` — 경매 물건 토탈 권리분석 요청(등기 발급 포함)

## 입력과 호출 예시

### `court_auction_total_ai_request` — 경매 물건 토탈 권리분석 요청(등기 발급 포함)

Start a full AI rights analysis of a Korean court auction item, including registry retrieval. 경매 사건(court·case_no·item_no)만 넣으면 목적물 부동산 고유번호로 등기부를 차례로 열람·발급하고 job_id 를 돌려줍니다(부동산등기부등본 옵션). 접수할 때 등기 장수 × 열람 1300P(발급 1700P)와 분석료 150~250P 가 모두 결제되므로 반드시 사용자에게 장수와 금액을 확인한 뒤 호출하세요. include_registry=false 로 이미 가진 등기(registry_job_ids·documents)를 넣으면 등기 비용은 0P입니다. 결과는 court_auction_total_ai_result 로 받습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `court` | string | 필수 | 법원 이름(예: 수원지방법원) 또는 법원 코드 |
| `case_no` | string | 필수 | 사건번호(예: 2024타경50731) |
| `item_no` | integer | 필수 | 물건번호 |
| `usage` | string | 선택 | view 열람(기본, 1장 1300P)·issue 발급(1장 1700P) |
| `include_registry` | boolean | 선택 | 부동산등기부등본 옵션(기본 true). false 면 자동 열람·발급을 끄고 registry_job_ids·documents 로 이미 가진 등기를 넣는다(등기 0P) |
| `registry_job_ids` | array | 선택 | include_registry=false 일 때 넣을 에이픽 부동산 등기 작업 번호(최대 4개) |
| `documents` | array | 선택 | include_registry=false 일 때 넣을 등기부 [{ pdf(base64) } 또는 { text }] 최대 5개 |
| `objects` | array | 선택 | 등기를 뗄 부동산 고유번호(14자리) 1~4개. 생략하면 목적물 전체(4개 이하일 때) |
| `include_statement` | boolean | 선택 | 매각물건명세서 반영(기본 true) |
| `include_appraisal` | boolean | 선택 | 감정가 토지·건물 안분(기본 true) |
| `include_building` | boolean | 선택 | 건축물대장(기본 true). 보고서에 실제로 붙으면 +50P. false 로 끌 수 있다 |
| `include_land` | boolean | 선택 | 토지대장(기본 true). 보고서에 실제로 붙으면 +50P(기존 include_ledger 지정 시 둘 다 그 값을 따른다) |
| `include_map` | boolean | 선택 | 지적도·임야도 도면(기본 true, 추가 요금 없음). false 로 끌 수 있다 |
| `idempotency_key` | string | 선택 | 중복 접수 방지 키(권장). 같은 키로 다시 호출하면 등기를 다시 접수하지 않는다 |
| `expected_price` | number | 선택 | 예상 낙찰가(원). 주면 배당 시뮬레이션에 쓴다(선택) |
| `auction_cost` | number | 선택 | 경매 집행비용(원, 선택) |
| `price_round` | integer | 선택 | 매각물건명세서의 몇 회차 최저가를 기준으로 할지(1~20, 선택) |
| `tenants` | array | 선택 | 알고 있는 임차인 정보 배열(최대 20건, 선택). 각 항목은 unit(호실)·deposit(보증금)·move_in(전입일)·fixed_date(확정일자) 등을 담는다 |
| `format` | string | 선택 | 응답 형식. json(기본)·both(JSON 에 보고서 PDF base64 포함). 형식은 요금에 영향 없음 |
| `subrogee_small_tenant` | string | 선택 | 보증기관이 승계한 보증금에 소액임차인 최우선변제를 인정할지. deny(기본)·allow. 반대 가정 결과는 응답 alternatives 에 함께 담긴다(선택) |
| `claim_basis` | string | 선택 | 경매 신청채권자 근저당권 청구액 기준. max(기본, 채권최고액)·claim(경매 청구금액, auction_lookup 으로 확인된 경우). 반대 기준 결과는 alternatives 에 담긴다(선택) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/court_auction_total_ai/request \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"court":"<court>","case_no":"<case_no>","item_no":1}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
