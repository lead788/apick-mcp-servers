# APICK 매매·전월세 실거래가 묶음

**Real estate trade and rent prices for a district and month in one call..**

지역·계약월의 매매와 전월세 실거래가를 한 번에 조회합니다. 보낸 입력으로 조회할 수 있는 항목만 결과에 담기며, 구성원마다 성공·실패가 나뉘어 돌아옵니다. 성공한 조회가 있으면 묶음 요금을 한 번 과금하고, 전부 실패하면 과금하지 않습니다.

- Endpoint: `https://apick.app/mcp/realestate-bundle` (Streamable HTTP)
- Registry: `app.apick/realestate-bundle`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-realestate-bundle https://apick.app/mcp/realestate-bundle \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-realestate-bundle": {
      "url": "https://apick.app/mcp/realestate-bundle",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `realestate_bundle` | 매매·전월세 실거래가 묶음 | Real estate trade and rent prices for a district and month in one call. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
