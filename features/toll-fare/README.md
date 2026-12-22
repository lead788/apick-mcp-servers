# APICK 고속도로 통행료 조회

**Look up Korea Expressway Corporation toll fares between two toll gates for vehicle class 1-5..**

출발·도착 영업소와 차종을 주면 경로별 통행료·거리·예상 소요시간을 정리합니다. 영업소 이름이 맞지 않거나 경로가 없으면 과금되지 않습니다. 영업소 이름이 정확히 일치하지 않으면 결과가 없을 수 있습니다. 가까운 영업소 이름을 확인해 주세요. 통행료는 고속도로 통행료만이며 주차·휴게소 등 다른 비용은 포함하지 않습니다. 영업소를 찾지 못하거나 경로가 없거나 조회에 실패하면 포인트가 차감되지 않습니다.

- Endpoint: `https://apick.app/mcp/toll-fare` (Streamable HTTP)
- Registry: `app.apick/toll-fare`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-toll-fare https://apick.app/mcp/toll-fare \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-toll-fare": {
      "url": "https://apick.app/mcp/toll-fare",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `toll_fare` | 고속도로 통행료 조회 | Look up Korea Expressway Corporation toll fares between two toll gates for vehicle class 1-5. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
