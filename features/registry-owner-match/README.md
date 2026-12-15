# APICK 등기부 현재 소유자 일치 확인

**Check whether a given name is a current owner on an already-issued Korean real-estate registry....**

이미 발급받은 부동산 등기부로, 계약 상대방 이름이 현재 소유자(공유자 포함)와 일치하는지 판정합니다. 전세·매매 계약 전에 집주인 본인 여부를 확인할 때 씁니다. 등기부를 다시 발급하지 않습니다. 이미 발급받은 등기부를 다시 쓰므로 등기부 발급 비용은 따로 들지 않고 판정 1건만 과금됩니다. 일치하지 않아도(아니오) 판정이 정상으로 끝났으므로 과금됩니다. 작업을 찾지 못했거나 요약에서 소유자를 읽지 못하면 과금되지 않습니다. 응답에는 소유자 이름을 싣지 않고 일치 여부와 현재 소유자(공유자) 수만 싣습니다.

- Endpoint: `https://apick.app/mcp/registry-owner-match` (Streamable HTTP)
- Registry: `app.apick/registry-owner-match`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-registry-owner-match https://apick.app/mcp/registry-owner-match \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-registry-owner-match": {
      "url": "https://apick.app/mcp/registry-owner-match",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `registry_owner_match` | 등기부 현재 소유자 일치 확인 | Check whether a given name is a current owner on an already-issued Korean real-estate registry document. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
