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

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
