---
name: apick-korean-forms
description: "한국 서식(계약서·신청서 등) 목록·항목·미리보기, AI 자동 채우기, 문서 생성. Use when the user asks for: 서식, 계약서서식, 서식자동작성, 문서양식. (APICK MCP: Korean official form catalog, preview, AI auto-fill and PDF generation)"
---

# APICK Korean Forms

한국 서식(계약서·신청서 등) 목록·항목·미리보기, AI 자동 채우기, 문서 생성.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-korean-forms https://apick.app/mcp/korean-forms \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `form_list`, `form_fields`, `form_preview`, `form_document`, `form_bundle`, `form_ai_fill`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `form_list` — 서식 목록
- `form_fields` — 서식 필드 정의
- `form_preview` — 서식 인식 미리보기
- `form_document` — 서식 자동작성
- `form_bundle` — 서식 묶음 ZIP
- `form_ai_fill` — 서식 AI 채우기

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
