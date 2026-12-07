# APICK Parcel Tracking

**Korean and international parcel tracking across 30+ carriers with auto carrier detection.**

택배사 30여 곳의 배송을 조회하고, 택배사를 모를 때 송장번호로 자동 판별합니다.

- Endpoint: `https://apick.app/mcp/parcel-tracking` (Streamable HTTP)
- Registry: `app.apick/parcel-tracking`
- Tools: **2**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-parcel-tracking https://apick.app/mcp/parcel-tracking \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-parcel-tracking": {
      "url": "https://apick.app/mcp/parcel-tracking",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 2개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `parcel_tracking` | 택배 배송조회 | Track a Korean parcel in real time by carrier code and tracking number. | read |
| `parcel_tracking_auto` | 택배 배송조회(자동) | Track a Korean parcel in real time with automatic carrier detection from the tracking number alone. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
