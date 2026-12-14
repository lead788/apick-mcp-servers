# APICK 자동차세 계산

**Calculate the annual Korean automobile tax from vehicle type, displacement, age and business use..**

승용·승합·화물·특수·3륜 이하의 연간 자동차세와 지방교육세를 계산합니다. 전기·수소 승용은 배기량 없이 정액(비영업 10만원), 영업용은 차령 경감·지방교육세가 없습니다. 연납 공제·감면은 계산하지 않습니다.

- Endpoint: `https://apick.app/mcp/vehicle-tax-calc` (Streamable HTTP)
- Registry: `app.apick/vehicle-tax-calc`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-vehicle-tax-calc https://apick.app/mcp/vehicle-tax-calc \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-vehicle-tax-calc": {
      "url": "https://apick.app/mcp/vehicle-tax-calc",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `vehicle_tax_calc` | 자동차세 계산 | Calculate the annual Korean automobile tax from vehicle type, displacement, age and business use. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
