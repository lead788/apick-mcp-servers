---
name: apick-get-pccc
description: "Retrieve a Korean Personal Customs Clearance Code (PCCC) by transaction ID. req_pccc 로 받은 tx_id 를 입력하면 처리 상태를 확인합니다. 아직 승인 전이면 status 는 pending, message 는 \"인증 대기중입니다.\" 이며 과금되지 않습니다. 승인이 끝나면 개인통관고유부호·주소와 함께 조회 완료 시각 checked_at 을 반환합니다. 요금은 req_pccc 때 결제되어 결과는 1회 무료이고, 같은 결과를 다시 받으면 2회부터 회당 20P 입니다. 발급된 부호가 없으면 message 는 \"조회된 개인통관고유부호가 없습니다.\" 입니다. 받은 결과는 저장하고 반복 호출하지 마세요. Use when the user asks for: 개인통관고유부호 조회, get pccc. (APICK MCP: APICK Korean API: get pccc)"
---

# APICK 개인통관고유부호 조회

Retrieve a Korean Personal Customs Clearance Code (PCCC) by transaction ID. req_pccc 로 받은 tx_id 를 입력하면 처리 상태를 확인합니다. 아직 승인 전이면 status 는 pending, message 는 "인증 대기중입니다." 이며 과금되지 않습니다. 승인이 끝나면 개인통관고유부호·주소와 함께 조회 완료 시각 checked_at 을 반환합니다. 요금은 req_pccc 때 결제되어 결과는 1회 무료이고, 같은 결과를 다시 받으면 2회부터 회당 20P 입니다. 발급된 부호가 없으면 message 는 "조회된 개인통관고유부호가 없습니다." 입니다. 받은 결과는 저장하고 반복 호출하지 마세요.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-get-pccc https://apick.app/mcp/get-pccc \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `get_pccc`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `get_pccc` — 개인통관고유부호 조회

## 입력과 호출 예시

### `get_pccc` — 개인통관고유부호 조회

Retrieve a Korean Personal Customs Clearance Code (PCCC) by transaction ID. req_pccc 로 받은 tx_id 를 입력하면 처리 상태를 확인합니다. 아직 승인 전이면 status 는 pending, message 는 "인증 대기중입니다." 이며 과금되지 않습니다. 승인이 끝나면 개인통관고유부호·주소와 함께 조회 완료 시각 checked_at 을 반환합니다. 요금은 req_pccc 때 결제되어 결과는 1회 무료이고, 같은 결과를 다시 받으면 2회부터 회당 20P 입니다. 발급된 부호가 없으면 message 는 "조회된 개인통관고유부호가 없습니다." 입니다. 받은 결과는 저장하고 반복 호출하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `tx_id` | string | 필수 | req_pccc 응답의 트랜잭션 ID |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_pccc \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"tx_id":"<tx_id>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
