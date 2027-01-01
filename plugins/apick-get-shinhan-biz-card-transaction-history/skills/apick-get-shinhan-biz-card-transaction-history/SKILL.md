---
name: apick-get-shinhan-biz-card-transaction-history
description: "req_shinhan_biz_card_transaction_history의 transactionId로 승인 상태와 신한은행 기업 법인카드 이용내역조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회만 전달하고 바로 삭제해 재다운로드할 수 없으므로 받은 결과를 바로 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. 결과를 받은 뒤 다시 조회하면 RESULT_EXPIRED가 반환되며 새로 접수해야 합니다. Use when the user asks for: 신한은행 기업 법인카드 이용내역조회 결과, get shinhan biz card transaction history. (APICK MCP: APICK Korean API: get shinhan biz card transaction history)"
---

# APICK 신한은행 기업 법인카드 이용내역조회 결과

req_shinhan_biz_card_transaction_history의 transactionId로 승인 상태와 신한은행 기업 법인카드 이용내역조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회만 전달하고 바로 삭제해 재다운로드할 수 없으므로 받은 결과를 바로 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. 결과를 받은 뒤 다시 조회하면 RESULT_EXPIRED가 반환되며 새로 접수해야 합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-get-shinhan-biz-card-transaction-history https://apick.app/mcp/get-shinhan-biz-card-transaction-history \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `get_shinhan_biz_card_transaction_history`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `get_shinhan_biz_card_transaction_history` — 신한은행 기업 법인카드 이용내역조회 결과

## 입력과 호출 예시

### `get_shinhan_biz_card_transaction_history` — 신한은행 기업 법인카드 이용내역조회 결과

req_shinhan_biz_card_transaction_history의 transactionId로 승인 상태와 신한은행 기업 법인카드 이용내역조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회만 전달하고 바로 삭제해 재다운로드할 수 없으므로 받은 결과를 바로 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. 결과를 받은 뒤 다시 조회하면 RESULT_EXPIRED가 반환되며 새로 접수해야 합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 동일 상품의 req_shinhan_biz_card_transaction_history 응답에서 받은 transactionId (소문자 16진수 32자리) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_shinhan_biz_card_transaction_history \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"transactionId":"<transactionId>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
