---
name: apick-tts-gemini-create
description: "Gemini 음성에 목소리·낭독 스타일·본문 또는 화자별 발화를 전달합니다. 기본 on 정규화는 합계 2,000자 한도와 스킬 요금이 적용됩니다. 꺼도 MP3·원문 ASS 결과 구조는 같습니다. Use when the user asks for: Gemini TTS 작업 접수, tts gemini create. (APICK MCP: APICK Korean API: tts gemini create)"
---

# APICK Gemini TTS 작업 접수

Gemini 음성에 목소리·낭독 스타일·본문 또는 화자별 발화를 전달합니다. 기본 on 정규화는 합계 2,000자 한도와 스킬 요금이 적용됩니다. 꺼도 MP3·원문 ASS 결과 구조는 같습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-tts-gemini-create https://apick.app/mcp/tts-gemini-create \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `tts_gemini_create`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `tts_gemini_create` — Gemini TTS 작업 접수

## 입력과 호출 예시

### `tts_gemini_create` — Gemini TTS 작업 접수

Gemini 음성에 목소리·낭독 스타일·본문 또는 화자별 발화를 전달합니다. 기본 on 정규화는 합계 2,000자 한도와 스킬 요금이 적용됩니다. 꺼도 MP3·원문 ASS 결과 구조는 같습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `voice_id` | string | 선택 | 목소리 목록의 ID. 기본 Kore |
| `text` | string | 선택 | utterances와 둘 중 하나 |
| `utterances` | array | 선택 | 각 항목 text, voice_id, style, speaker, emotion, tone, accent, pace, pitch, volume_gain_db |
| `style` | string | 선택 | 자유 서술 낭독 스타일 |
| `emotion` | string | 선택 | 감정 표현. 생략 시 기본 |
| `tone` | string | 선택 | 용도·톤. 생략 시 기본 |
| `accent` | string | 선택 | 억양. 생략 시 표준어 |
| `pace` | number | 선택 | 말 속도 배율 0.5~2.0. 1이 기본 |
| `pitch` | number | 선택 | 음높이 -12~12 반음. 0이 기본 |
| `volume_gain_db` | number | 선택 | 음량 보정 -12~12 dB. 0이 기본 |
| `speakers` | object | 선택 | 화자 이름 → {voice_id, style, emotion, tone, accent, pace, pitch, volume_gain_db} |
| `multi_speaker` | boolean | 선택 | 멀티화자. Gemini는 화자 2명까지 한 호출, ChatGPT는 발화별 목소리 대화 |
| `normalize_text` | boolean | 선택 | 기본 true, 정규화 추가 과금 |
| `idempotency_key` | string | 선택 | 같은 요청의 재접수 키 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/tts/gemini/jobs \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
