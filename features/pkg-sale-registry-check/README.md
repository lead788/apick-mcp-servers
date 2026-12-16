# APICK 매매 계약 전 등기부 점검 묶음

**One-call pre-purchase check on an already-issued Korean real-estate registry: owner match,....**

이미 발급받은 부동산 등기부 하나로 현재 소유자 일치, 근저당·전세권 잔존(금액 합계), 압류·가압류·경매 잔존, 신탁 등기, 공유(지분) 소유를 한 번에 판정합니다. 등기부를 다시 발급하지 않습니다. 다섯 항목이 모두 판정되면 80P, 일부만 판정되면 판정된 항목만큼만 과금됩니다. 모두 실패하면 과금되지 않습니다. summary.flagged 에 위험으로 나온 항목 키가 들어 있습니다(소유자 불일치, 근저당·압류·신탁 잔존, 공유 소유). 등기부 발급은 이 묶음에 포함되지 않으며 정가로 따로 발급합니다.

- Endpoint: `https://apick.app/mcp/pkg-sale-registry-check` (Streamable HTTP)
- Registry: `app.apick/pkg-sale-registry-check`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-pkg-sale-registry-check https://apick.app/mcp/pkg-sale-registry-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-pkg-sale-registry-check": {
      "url": "https://apick.app/mcp/pkg-sale-registry-check",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `pkg_sale_registry_check` | 매매 계약 전 등기부 점검 묶음 | One-call pre-purchase check on an already-issued Korean real-estate registry: owner match, mortgages, seizures, trust registration and co-ownership. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
