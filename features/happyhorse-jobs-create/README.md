# APICK HappyHorse 영상 작업 접수

**APICK Korean API: happyhorse jobs create.**

Submit an asynchronous HappyHorse video generation job. Select version and tier; supported modes, durations and prices depend on the selected version. HappyHorse 영상 생성 작업을 비동기로 접수합니다. text/image/reference 세 가지 mode를 지원하며, happyhorse_jobs_status Tool로 상태를 조회하고 완료되면 응답의 result_url(REST 다운로드 주소, 7일 이내 유효)로 다운로드합니다. 접수 시 duration × 초당 포인트(해상도별로 다름, resolution 참고)가 예약 차감되고 완료 시 확정, 실패·시간 초과 시 전액 환불됩니다.

- Endpoint: `https://apick.app/mcp/happyhorse-jobs-create` (Streamable HTTP)
- Registry: `app.apick/happyhorse-jobs-create`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-happyhorse-jobs-create https://apick.app/mcp/happyhorse-jobs-create \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-happyhorse-jobs-create": {
      "url": "https://apick.app/mcp/happyhorse-jobs-create",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `happyhorse_jobs_create` | HappyHorse 영상 작업 접수 | Submit an asynchronous HappyHorse video generation job. Select version and tier; supported modes, durations and prices depend on the selected version. HappyHorse | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
