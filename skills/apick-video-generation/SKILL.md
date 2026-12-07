---
name: apick-video-generation
description: "AI 영상 생성 작업(접수·상태 조회)을 여러 영상 모델로 제공합니다. Use when the user asks for: 영상생성, AI영상, 텍스트투비디오. (APICK MCP: Asynchronous AI video generation jobs with multiple video model families)"
---

# APICK Video Generation

AI 영상 생성 작업(접수·상태 조회)을 여러 영상 모델로 제공합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-video-generation https://apick.app/mcp/video-generation \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `seedance_jobs_create`, `seedance_jobs_status`, `veo_jobs_create`, `veo_jobs_status`, `kling_jobs_create`, `kling_jobs_status` 외 2개.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `seedance_jobs_create` — Seedance 영상 작업 접수
- `seedance_jobs_status` — Seedance 영상 작업 상태
- `veo_jobs_create` — Veo 영상 작업 접수
- `veo_jobs_status` — Veo 영상 작업 상태
- `kling_jobs_create` — Kling 영상 작업 접수
- `kling_jobs_status` — Kling 영상 작업 상태
- `gemini_jobs_create` — Gemini 영상 작업 접수
- `gemini_jobs_status` — Gemini 영상 작업 상태

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
