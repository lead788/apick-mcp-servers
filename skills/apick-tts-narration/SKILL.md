---
name: apick-tts-narration
description: "한국어 TTS 내레이션 작업(견적·생성·상태·결과·자막), 목소리 목록, 음성 변환. Use when the user asks for: TTS, 내레이션, 음성합성, 자막, 목소리변환. (APICK MCP: Korean text to speech narration jobs with subtitles, voice options and voice conversion)"
---

# APICK TTS Narration

한국어 TTS 내레이션 작업(견적·생성·상태·결과·자막), 목소리 목록, 음성 변환.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-tts-narration https://apick.app/mcp/tts-narration \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `tts_options`, `tts_quote`, `tts_jobs_create`, `tts_jobs_status`, `tts_jobs_cancel`, `tts_jobs_result` 외 6개.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `tts_options` — TTS 표현·화자 옵션
- `tts_quote` — TTS 예상 요금
- `tts_jobs_create` — TTS 작업 접수
- `tts_jobs_status` — TTS 작업 상태 조회
- `tts_jobs_cancel` — TTS 작업 취소
- `tts_jobs_result` — TTS MP3 결과 다운로드
- `tts_jobs_subtitles` — TTS ASS 자막 다운로드
- `tts_gemini_create` — Gemini TTS 작업 접수
- `tts_gemini_voices` — Gemini TTS 목소리 목록
- `tts_openai_create` — ChatGPT TTS 작업 접수
- `tts_openai_voices` — ChatGPT TTS 목소리 목록
- `voice_change` — 음성 변조

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
