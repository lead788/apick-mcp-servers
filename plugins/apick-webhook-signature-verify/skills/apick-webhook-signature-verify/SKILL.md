---
name: apick-webhook-signature-verify
description: "비밀값·타임스탬프·본문을 받아 웹훅 서명이 맞는지 예/아니오로 검증합니다. 웹훅 수신 서버 개발·장애 점검에 씁니다. 비밀값은 응답에 남기지 않습니다. 서명을 계산해 대조했으면 과금됩니다. 비밀값·서명이 없으면 판정하지 않고 과금되지 않습니다. Use when the user asks for: 웹훅 서명 확인, webhook signature verify. (APICK MCP: Verify a webhook HMAC-SHA256 signature against a secret, timestamp and body.)"
---

# APICK 웹훅 서명 확인

비밀값·타임스탬프·본문을 받아 웹훅 서명이 맞는지 예/아니오로 검증합니다. 웹훅 수신 서버 개발·장애 점검에 씁니다. 비밀값은 응답에 남기지 않습니다. 서명을 계산해 대조했으면 과금됩니다. 비밀값·서명이 없으면 판정하지 않고 과금되지 않습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-webhook-signature-verify https://apick.app/mcp/webhook-signature-verify \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `webhook_signature_verify`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `webhook_signature_verify` — 웹훅 서명 확인

## 입력과 호출 예시

### `webhook_signature_verify` — 웹훅 서명 확인

Verify a webhook HMAC-SHA256 signature against a secret, timestamp and body. 비밀값·타임스탬프·본문을 받아 웹훅 서명이 맞는지 예/아니오로 검증합니다. 웹훅 수신 서버 개발·장애 점검에 씁니다. 비밀값은 응답에 남기지 않습니다. 서명을 계산해 대조했으면 과금됩니다. 비밀값·서명이 없으면 판정하지 않고 과금되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `secret` | string | 필수 | 웹훅 비밀값(응답에 남기지 않습니다). |
| `timestamp` | string | 필수 | 서명 시점의 Unix 초 타임스탬프. |
| `body` | string | 필수 | 서명 대상 본문 문자열(원문 그대로). |
| `signature` | string | 필수 | 받은 서명(HMAC-SHA256 hex). sha256= 접두사는 빼고 계산합니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/webhook_signature_verify \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"secret":"<secret>","timestamp":"<timestamp>","body":"<body>","signature":"<signature>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
