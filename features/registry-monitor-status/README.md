# APICK 등기 변동 모니터링 상태

**APICK Korean API: registry monitor status.**

Get the status and detected changes of one Korean registry monitoring target. iros_monitor_register 가 돌려준 target_id 로 대상 1건의 상태·기간·최근 확인 결과와 감지된 변동을 조회합니다. 무료입니다.

- Endpoint: `https://apick.app/mcp/registry-monitor-status` (Streamable HTTP)
- Registry: `app.apick/registry-monitor-status`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-registry-monitor-status https://apick.app/mcp/registry-monitor-status \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-registry-monitor-status": {
      "url": "https://apick.app/mcp/registry-monitor-status",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `iros_monitor_status` | 등기 변동 모니터링 상태 | Get the status and detected changes of one Korean registry monitoring target. iros_monitor_register | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
