# APICK TTS Narration

**Korean text to speech narration jobs with subtitles, voice options and voice conversion.**

한국어 TTS 내레이션 작업(견적·생성·상태·결과·자막), 목소리 목록, 음성 변환.

- Endpoint: `https://apick.app/mcp/tts-narration` (Streamable HTTP)
- Registry: `app.apick/tts-narration`
- Tools: **12**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-tts-narration https://apick.app/mcp/tts-narration \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-tts-narration": {
      "url": "https://apick.app/mcp/tts-narration",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 12개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `tts_options` | TTS 표현·화자 옵션 | Gemini·ChatGPT | read |
| `tts_quote` | TTS 예상 요금 | 합성·정규화 예상 요금과 최대 예약금을 조회합니다. 실제 정산액은 완료된 작업의 billing을 확인하세요. | read |
| `tts_jobs_create` | TTS 작업 접수 | 한국어 TTS를 접수합니다. 기본 정규화 스킬이 발음을 다듬으며 추가 요금이 합산됩니다. normalize_text=false로 끌 수 있습니다. 완료 후 MP3와 원문 ASS를 공통 API로 받습니다. 서버 오류로 최종 실패하면 정규화까지 전액 환불하고, 연결 종료는 정상 과금합니다. | action |
| `tts_jobs_status` | TTS 작업 상태 조회 | Get the public status and result availability of a TTS job. TTS | read |
| `tts_jobs_cancel` | TTS 작업 취소 | waiting | action |
| `tts_jobs_result` | TTS MP3 결과 다운로드 | Download the completed MP3 result once as base64. | action |
| `tts_jobs_subtitles` | TTS ASS 자막 다운로드 | Download the completed ASS subtitles once as base64. | action |
| `tts_gemini_create` | Gemini TTS 작업 접수 | Gemini | action |
| `tts_gemini_voices` | Gemini TTS 목소리 목록 | 공개 기본·확장 목소리, 성별·공식 음색, 검증 시각을 조회합니다. 연령은 별도 검수된 경우에만 표시합니다. | read |
| `tts_openai_create` | ChatGPT TTS 작업 접수 | ChatGPT | action |
| `tts_openai_voices` | ChatGPT TTS 목소리 목록 | ChatGPT TTS | read |
| `voice_change` | 음성 변조 | Modulate the voice in a video or audio file to a lower or higher pitch. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
