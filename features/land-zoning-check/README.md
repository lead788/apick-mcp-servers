# APICK 지역지구 지정 확인(용도지역·지구·구역)

**Check from the Korean building register whether a land parcel has any designated zoning district....**

건축물대장 지역지구 정보로 해당 필지에 지정된 지구·구역의 명칭과 구분을 확인합니다. 토지 매입·개발·건축 전에 규제 여부를 빠르게 볼 때 씁니다. 지정이 없어도(아니오) 조회가 정상으로 끝났으므로 과금됩니다. 건축물대장을 찾지 못했거나 조회에 실패하면 과금되지 않습니다.

- Endpoint: `https://apick.app/mcp/land-zoning-check` (Streamable HTTP)
- Registry: `app.apick/land-zoning-check`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-land-zoning-check https://apick.app/mcp/land-zoning-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-land-zoning-check": {
      "url": "https://apick.app/mcp/land-zoning-check",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `land_zoning_check` | 지역지구 지정 확인(용도지역·지구·구역) | Check from the Korean building register whether a land parcel has any designated zoning district or zone. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
