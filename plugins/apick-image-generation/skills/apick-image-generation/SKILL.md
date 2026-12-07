---
name: apick-image-generation
description: "AI 이미지 생성·편집과 대량 이미지 작업. Use when the user asks for: 이미지생성, 이미지편집, AI이미지. (APICK MCP: AI image generation, editing and batch image jobs)"
---

# APICK Image Generation

AI 이미지 생성·편집과 대량 이미지 작업.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-image-generation https://apick.app/mcp/image-generation \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `image_generate`, `image_edit`, `image_batch_create`, `image_batch_status`, `image_batch_result`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `image_generate` — 이미지 한 장 생성
- `image_edit` — 이미지 한 장 편집
- `image_batch_create` — 이미지 대량 작업 생성
- `image_batch_status` — 이미지 대량 작업 상태
- `image_batch_result` — 이미지 대량 작업 결과

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
