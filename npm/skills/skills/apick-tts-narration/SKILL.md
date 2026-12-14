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

## 입력과 호출 예시

### `tts_options` — TTS 표현·화자 옵션

Gemini·ChatGPT의 표현 옵션과 화자 수 제한을 조회합니다. 수치 입력이 정밀한 음향 조절을 보장하지는 않습니다.

입력 값이 없습니다.

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/tts/options \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `tts_quote` — TTS 예상 요금

합성·정규화 예상 요금과 최대 예약금을 조회합니다. 실제 정산액은 완료된 작업의 billing을 확인하세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `engine` | string | 선택 | 기본 gemini |
| `voice_id` | string | 선택 | 목소리 ID. 생략 시 엔진 기본 목소리 |
| `text` | string | 선택 | 합성 본문 |
| `utterances` | array | 선택 | 발화 목록 |
| `style` | string | 선택 | 자유 서술 낭독 스타일 |
| `emotion` | string | 선택 | 감정 표현. 생략 시 기본 |
| `tone` | string | 선택 | 용도·톤. 생략 시 기본 |
| `accent` | string | 선택 | 억양. 생략 시 표준어 |
| `pace` | number | 선택 | 말 속도 배율 0.5~2.0. 1이 기본 |
| `pitch` | number | 선택 | 음높이 -12~12 반음. 0이 기본 |
| `volume_gain_db` | number | 선택 | 음량 보정 -12~12 dB. 0이 기본 |
| `speakers` | object | 선택 | 화자 이름 → {voice_id, style, emotion, tone, accent, pace, pitch, volume_gain_db} |
| `multi_speaker` | boolean | 선택 | 멀티화자. Gemini는 화자 2명까지 한 호출, ChatGPT는 발화별 목소리 대화 |
| `normalize_text` | boolean | 선택 | 기본 true |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/tts/quote \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `tts_jobs_create` — TTS 작업 접수

한국어 TTS를 접수합니다. 기본 정규화 스킬이 발음을 다듬으며 추가 요금이 합산됩니다. normalize_text=false로 끌 수 있습니다. 완료 후 MP3와 원문 ASS를 공통 API로 받습니다. 서버 오류로 최종 실패하면 정규화까지 전액 환불하고, 연결 종료는 정상 과금합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `voice_id` | string | 선택 | Gemini 목소리 ID. 기본 Kore. tts_gemini_voices에서 기본·확장 목록 조회 |
| `text` | string | 선택 | 합성할 한국어 텍스트. utterances와 둘 중 하나 |
| `utterances` | array | 선택 | 발화 목록. text와 둘 중 하나 |
| `style` | string | 선택 | 자유 서술 낭독 스타일 |
| `emotion` | string | 선택 | 감정 표현. 생략 시 기본 |
| `tone` | string | 선택 | 용도·톤. 생략 시 기본 |
| `accent` | string | 선택 | 억양. 생략 시 표준어 |
| `pace` | number | 선택 | 말 속도 배율 0.5~2.0. 1이 기본 |
| `pitch` | number | 선택 | 음높이 -12~12 반음. 0이 기본 |
| `volume_gain_db` | number | 선택 | 음량 보정 -12~12 dB. 0이 기본 |
| `speakers` | object | 선택 | 화자 이름 → {voice_id, style, emotion, tone, accent, pace, pitch, volume_gain_db} |
| `multi_speaker` | boolean | 선택 | 멀티화자. Gemini는 화자 2명까지 한 호출, ChatGPT는 발화별 목소리 대화 |
| `normalize_text` | boolean | 선택 | 기본 true. 정규화 스킬 비용 합산, false는 실행·과금 생략 |
| `idempotency_key` | string | 선택 | 접수 응답 유실 시 같은 요청에 재사용할 키 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/tts/jobs \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `tts_jobs_status` — TTS 작업 상태 조회

Get the public status and result availability of a TTS job. TTS 작업의 waiting, processing, completed, cancelled, failed 상태와 MP3·ASS 자막 준비 여부를 조회합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `job_id` | string | 필수 | 작업 접수에서 받은 32자리 ID |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/tts/jobs/:job_id \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"job_id":"<job_id>"}'
```

### `tts_jobs_cancel` — TTS 작업 취소

waiting 또는 processing TTS 작업에 취소를 요청합니다. 이미 수행한 유료 처리분은 정산하고 미사용 예약금은 해제합니다. 연결 종료만으로는 취소되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `job_id` | string | 필수 | 취소할 32자리 ID |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/tts/jobs/:job_id/cancel \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"job_id":"<job_id>"}'
```

### `tts_jobs_result` — TTS MP3 결과 다운로드

Download the completed MP3 result once as base64. 완료된 TTS MP3 결과를 base64로 한 번 내려받습니다. 호출이 시작되면 서버 원본이 소모되므로 재실행할 수 없습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `job_id` | string | 필수 | completed 상태인 32자리 ID |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/tts/jobs/:job_id/result \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"job_id":"<job_id>"}'
```

### `tts_jobs_subtitles` — TTS ASS 자막 다운로드

Download the completed ASS subtitles once as base64. 완료된 TTS의 발화 타이밍 ASS 자막을 base64로 한 번 내려받습니다. 호출이 시작되면 자막 원본이 소모되므로 재실행할 수 없습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `job_id` | string | 필수 | completed 상태인 32자리 ID |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/tts/jobs/:job_id/subtitles \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"job_id":"<job_id>"}'
```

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

나머지 도구의 입력은 `tools/list` 와 연동 가이드를 참고하세요.

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
