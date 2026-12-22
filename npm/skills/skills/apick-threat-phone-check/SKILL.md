---
name: apick-threat-phone-check
description: "북미 지역 전화번호가 원치 않는 전화로 반복 신고된 번호인지 신고 건수와 함께 확인합니다. Use when the user asks for: 해외 발신번호 신고 이력 조회, threat phone check. (APICK MCP: Check whether a North American phone number has been repeatedly reported for unwanted calls.)"
---

# APICK 해외 발신번호 신고 이력 조회

북미 지역 전화번호가 원치 않는 전화로 반복 신고된 번호인지 신고 건수와 함께 확인합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-threat-phone-check https://apick.app/mcp/threat-phone-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `threat_phone_check`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `threat_phone_check` — 해외 발신번호 신고 이력 조회

## 입력과 호출 예시

### `threat_phone_check` — 해외 발신번호 신고 이력 조회

Check whether a North American phone number has been repeatedly reported for unwanted calls. 북미 지역 전화번호가 원치 않는 전화로 반복 신고된 번호인지 신고 건수와 함께 확인합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `phone` | string | 필수 | 조회할 전화번호 (국가번호 포함, 예: +1 888-530-6830) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/threat_phone_check \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"phone":"<phone>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
