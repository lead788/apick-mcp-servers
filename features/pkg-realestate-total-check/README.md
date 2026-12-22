# APICK 부동산 통합 조회 패키지

**One-call Korean property report by address: building profile, seismic design, zoning, land and....**

주소 하나로 건물 기본 정보, 내진설계, 지역지구 지정, 토지·공시지가, 지역 매매 시세 추이, 전세가율을 한 번에 조회합니다. 필지번호나 지역코드를 따로 찾을 필요가 없고, 조회하지 못한 항목은 과금하지 않습니다. 여섯 항목이 모두 조회되면 230P, 일부만 조회되면 조회된 항목만큼만 과금됩니다. 모두 실패하면 과금되지 않습니다. 매매 시세와 전세가율은 해당 시군구의 실거래 신고를 기준으로 계산합니다. 건물이 없는 토지나 거래가 없는 달은 그 항목만 error 로 표시되고 과금되지 않습니다.

- Endpoint: `https://apick.app/mcp/pkg-realestate-total-check` (Streamable HTTP)
- Registry: `app.apick/pkg-realestate-total-check`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-pkg-realestate-total-check https://apick.app/mcp/pkg-realestate-total-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-pkg-realestate-total-check": {
      "url": "https://apick.app/mcp/pkg-realestate-total-check",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `pkg_realestate_total_check` | 부동산 통합 조회 패키지 | One-call Korean property report by address: building profile, seismic design, zoning, land and official price, area sale-price trend and jeonse ratio. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
