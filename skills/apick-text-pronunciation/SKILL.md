---
name: apick-text-pronunciation
description: "Rewrite Korean text that mixes digits, units, symbols and English into plain Hangul a speech synthesizer reads correctly (e.g. 5마리 → 다섯 마리, 400km → 사백 킬로미터). 숫자·단위·기호·영문이 섞인 한국어 문장을 음성 합성기가 정확히 읽을 수 있는 한글 문장으로 바꿉니다. TTS 원고 전처리에 씁니다. Use when the user asks for: 한글 표기 정규화, text pronunciation. (APICK MCP: APICK Korean API: text pronunciation)"
---

# APICK 한글 표기 정규화

Rewrite Korean text that mixes digits, units, symbols and English into plain Hangul a speech synthesizer reads correctly (e.g. 5마리 → 다섯 마리, 400km → 사백 킬로미터). 숫자·단위·기호·영문이 섞인 한국어 문장을 음성 합성기가 정확히 읽을 수 있는 한글 문장으로 바꿉니다. TTS 원고 전처리에 씁니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-text-pronunciation https://apick.app/mcp/text-pronunciation \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `text_pronunciation`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `text_pronunciation` — 한글 표기 정규화

## 입력과 호출 예시

### `text_pronunciation` — 한글 표기 정규화

Rewrite Korean text that mixes digits, units, symbols and English into plain Hangul a speech synthesizer reads correctly (e.g. 5마리 → 다섯 마리, 400km → 사백 킬로미터). 숫자·단위·기호·영문이 섞인 한국어 문장을 음성 합성기가 정확히 읽을 수 있는 한글 문장으로 바꿉니다. TTS 원고 전처리에 씁니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `text` | string | 필수 | 바꿀 한국어 문장 |
| `mode` | string | 선택 | 변환 방식 (normalize 만 지원, 기본값) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/llm/text_pronunciation \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"text":"<text>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
