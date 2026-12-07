# APICK Video Generation

**Asynchronous AI video generation jobs with multiple video model families.**

AI 영상 생성 작업(접수·상태 조회)을 여러 영상 모델로 제공합니다.

- Endpoint: `https://apick.app/mcp/video-generation` (Streamable HTTP)
- Registry: `app.apick/video-generation`
- Tools: **8**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-video-generation https://apick.app/mcp/video-generation \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-video-generation": {
      "url": "https://apick.app/mcp/video-generation",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 8개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `seedance_jobs_create` | Seedance 영상 작업 접수 | Submit an asynchronous Seedance video generation job. Select version and tier; supported modes, durations and prices depend on the selected version. Seedance | action |
| `seedance_jobs_status` | Seedance 영상 작업 상태 | Check the status of a Seedance video generation job submitted via seedance_jobs_create. Seedance | read |
| `veo_jobs_create` | Veo 영상 작업 접수 | Submit an asynchronous Veo video generation job. Select version and tier; supported modes, durations and prices depend on the selected version. Veo | action |
| `veo_jobs_status` | Veo 영상 작업 상태 | Check the status of a Veo video generation job submitted via veo_jobs_create. Veo | read |
| `kling_jobs_create` | Kling 영상 작업 접수 | Submit an asynchronous Kling video generation job. Select version and tier; supported modes, durations and prices depend on the selected version. Kling | action |
| `kling_jobs_status` | Kling 영상 작업 상태 | Check the status of a Kling video generation job submitted via kling_jobs_create. Kling | read |
| `gemini_jobs_create` | Gemini 영상 작업 접수 | Submit an asynchronous Gemini video generation job. Select version and tier; supported modes, durations and prices depend on the selected version. Gemini | action |
| `gemini_jobs_status` | Gemini 영상 작업 상태 | Check the status of a Gemini video generation job submitted via gemini_jobs_create. Gemini | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
