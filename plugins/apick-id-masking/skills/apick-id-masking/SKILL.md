---
name: apick-id-masking
description: "신분증 이미지의 주민등록번호 뒷자리와 개인정보를 가려 주고 실명 대조(name_rrn_auth)를 제공합니다. Use when the user asks for: 주민번호마스킹, 신분증마스킹, 실명확인, 개인정보가림. (APICK MCP: Mask resident registration numbers and personal data on Korean ID document images)"
---

# APICK ID Masking

신분증 이미지의 주민등록번호 뒷자리와 개인정보를 가려 주고 실명 대조(name_rrn_auth)를 제공합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-id-masking https://apick.app/mcp/id-masking \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `hide_rrn`, `identity_document_residence_card`, `identity_document_passport`, `identity_document_id_card`, `identity_document_driver_license`, `name_rrn_auth`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `hide_rrn` — 개인정보 마스킹(주민등록번호)
- `identity_document_residence_card` — 외국인등록증 개인정보 마스킹
- `identity_document_passport` — 여권 개인정보 마스킹
- `identity_document_id_card` — 주민등록증 개인정보 마스킹
- `identity_document_driver_license` — 운전면허증 개인정보 마스킹
- `name_rrn_auth` — 성명/주민등록번호 실명확인

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
