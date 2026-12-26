---
name: apick-court-auction-docs
description: "법원 경매 물건의 매각물건명세서(쪽 이미지·이미지 PDF·판독 JSON)와 현황조사서(정형 JSON)를 받습니다. 준비된 문서가 있으면 바로 docs[]·images[]·json·bundle_url 을, 아직 없으면 202 와 job_id 를 돌려주며 court_auction_docs_status 로 완료를 확인합니다. 문서 묶음 ZIP 내려받기는 합계 10MB 이하는 30P, 초과분은 10MB 단위마다 10P가 추가됩니다. 공개 기간 밖이거나 사건이 없으면 접수하지 않아 과금되지 않습니다. Use when the user asks for: 법원 경매 문서, court auction docs. (APICK MCP: Get Korean court auction documents: the sale item specification (page images, image PDF and...)"
---

# APICK 법원 경매 문서

법원 경매 물건의 매각물건명세서(쪽 이미지·이미지 PDF·판독 JSON)와 현황조사서(정형 JSON)를 받습니다. 준비된 문서가 있으면 바로 docs[]·images[]·json·bundle_url 을, 아직 없으면 202 와 job_id 를 돌려주며 court_auction_docs_status 로 완료를 확인합니다. 문서 묶음 ZIP 내려받기는 합계 10MB 이하는 30P, 초과분은 10MB 단위마다 10P가 추가됩니다. 공개 기간 밖이거나 사건이 없으면 접수하지 않아 과금되지 않습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-court-auction-docs https://apick.app/mcp/court-auction-docs \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `court_auction_docs`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `court_auction_docs` — 법원 경매 문서

## 입력과 호출 예시

### `court_auction_docs` — 법원 경매 문서

Get Korean court auction documents: the sale item specification (page images, image PDF and structured JSON) and the site survey report (structured JSON). 법원 경매 물건의 매각물건명세서(쪽 이미지·이미지 PDF·판독 JSON)와 현황조사서(정형 JSON)를 받습니다. 준비된 문서가 있으면 바로 docs[]·images[]·json·bundle_url 을, 아직 없으면 202 와 job_id 를 돌려주며 court_auction_docs_status 로 완료를 확인합니다. 문서 묶음 ZIP 내려받기는 합계 10MB 이하는 30P, 초과분은 10MB 단위마다 10P가 추가됩니다. 공개 기간 밖이거나 사건이 없으면 접수하지 않아 과금되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `court` | string | 필수 | 법원 이름 또는 법원 코드 (예: 서울중앙지방법원) |
| `case_no` | string | 필수 | 사건번호 (예: 2024타경12345) |
| `item_no` | string | 선택 | 물건번호 (기본 1) |
| `doc_type` | string | 선택 | 문서 종류 (기본 all: 매각물건명세서+현황조사서, appraisal 은 감정평가서 단독) |
| `idempotency_key` | string | 선택 | 중복 접수 방지 키. 같은 키로 다시 호출하면 기존 작업을 돌려줍니다 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/court_auction_docs \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"court":"<court>","case_no":"<case_no>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
