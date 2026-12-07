# APICK TTS 예상 요금

**합성·정규화 예상 요금과 최대 예약금을 조회합니다.**

TTS 예상 요금

- Endpoint: `https://apick.app/mcp/tts-jobs` (Streamable HTTP)
- Registry: `app.apick/tts-jobs`
- Tools: **6**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-tts-jobs https://apick.app/mcp/tts-jobs \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-tts-jobs": {
      "url": "https://apick.app/mcp/tts-jobs",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 6개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `tts_quote` | TTS 예상 요금 | 합성·정규화 예상 요금과 최대 예약금을 조회합니다. 실제 정산액은 완료된 작업의 billing을 확인하세요. | read |
| `tts_jobs_create` | TTS 작업 접수 | 한국어 TTS를 접수합니다. 기본 정규화 스킬이 발음을 다듬으며 추가 요금이 합산됩니다. normalize_text=false로 끌 수 있습니다. 완료 후 MP3와 원문 ASS를 공통 API로 받습니다. 서버 오류로 최종 실패하면 정규화까지 전액 환불하고, 연결 종료는 정상 과금합니다. | action |
| `tts_jobs_status` | TTS 작업 상태 조회 | Get the public status and result availability of a TTS job. TTS | read |
| `tts_jobs_result` | TTS MP3 결과 다운로드 | Download the completed MP3 result once as base64. | action |
| `tts_jobs_subtitles` | TTS ASS 자막 다운로드 | Download the completed ASS subtitles once as base64. | action |
| `tts_jobs_cancel` | TTS 작업 취소 | waiting | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
