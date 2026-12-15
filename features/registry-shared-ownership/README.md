# APICK 공유(지분) 소유 여부 확인

**Check from an already-issued Korean real-estate registry whether the property is co-owned in....**

이미 발급받은 부동산 등기부로 소유자가 한 명(단독)인지, 여러 명이 지분으로 나눠 가진 공유인지 판정하고 공유자 수를 알려 줍니다. 공유 부동산은 계약에 공유자 동의가 필요합니다. 등기부를 다시 발급하지 않습니다. 이미 발급받은 등기부를 다시 쓰므로 등기부 발급 비용은 따로 들지 않고 판정 1건만 과금됩니다. 단독(아니오)도 판정이 정상으로 끝났으므로 과금됩니다. 소유지분현황을 읽지 못하면 과금되지 않습니다. 명의인 이름은 응답에 싣지 않고 detail.holders 에 수만 알려 줍니다.

- Endpoint: `https://apick.app/mcp/registry-shared-ownership` (Streamable HTTP)
- Registry: `app.apick/registry-shared-ownership`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-registry-shared-ownership https://apick.app/mcp/registry-shared-ownership \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-registry-shared-ownership": {
      "url": "https://apick.app/mcp/registry-shared-ownership",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `registry_shared_ownership` | 공유(지분) 소유 여부 확인 | Check from an already-issued Korean real-estate registry whether the property is co-owned in shares, and how many holders there are. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
