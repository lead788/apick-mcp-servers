---
name: apick-contact-validation
description: "이메일 유효성·위험도(일괄 포함), 전화번호 유효성, 스팸 번호 여부를 검사합니다. Use when the user asks for: 이메일검증, 전화번호검증, 스팸번호, 이메일위험. (APICK MCP: Email validity and risk checks, phone number validity and spam number lookup)"
---

# APICK Contact Validation

이메일 유효성·위험도(일괄 포함), 전화번호 유효성, 스팸 번호 여부를 검사합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-contact-validation https://apick.app/mcp/contact-validation \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `check_email_valid`, `email_risk_batch`, `check_phone_valid`, `check_spam_number`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `check_email_valid` — 이메일 유효성 검사
- `email_risk_batch` — 이메일 위험도 일괄 검사
- `check_phone_valid` — 전화번호 유효성 검사
- `check_spam_number` — 스팸/광고/범죄 전화번호 조회

## 입력과 호출 예시

### `check_email_valid` — 이메일 유효성 검사

Validate email syntax, MX availability, and free or disposable domain status. 이메일 형식, MX 수신 가능 여부, 무료·일회용 메일 여부를 검사합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `email` | string | 필수 | 이메일 주소 (예: sample.user@gmail.com) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/check_email_valid \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"email":"<email>"}'
```

### `email_risk_batch` — 이메일 위험도 일괄 검사

Check up to 100 emails at once and return syntax, disposable, free, role-account flags and a risk level for each. 이메일 주소 목록을 한 번에 100건까지 받아 형식·일회용 메일·무료 메일·공용 주소 여부와 위험 등급(high·medium·low)을 돌려줍니다. 도메인 목록으로 판정하며 메일 서버 조회는 하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `emails` | string | 필수 | 이메일 주소를 줄바꿈 또는 쉼표로 구분해 최대 100건 (예: a@example.com, b@example.com) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/email_risk_batch \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"emails":"<emails>"}'
```

### `check_phone_valid` — 전화번호 유효성 검사

Validate and format a phone number and check the carrier and line type. 전화번호 형식 검사와 통신사·회선유형 확인을 함께 제공합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `number` | string | 필수 | 전화번호 (예: 01012341234, 해외는 +국가코드 형식) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/check_phone_valid \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"number":"<number>"}'
```

### `check_spam_number` — 스팸/광고/범죄 전화번호 조회

Check whether a phone number has been reported for spam, advertising, or criminal use in Korea. 스팸/광고/범죄에 사용된 전화번호인지 조회합니다. 수신 전화 필터링, 이상 거래 탐지 등에 사용합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `number` | string | 필수 | 전화번호 (예: 01012341234) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/check_spam_number \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"number":"<number>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
