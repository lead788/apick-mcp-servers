# APICK 건축물 시가표준액 조회

**Look up the local-tax standard market price of a building unit (officetel, commercial unit,....**

주소 또는 PNU(19자리)로 기준연도별 건축물 시가표준액과 연면적을 조회합니다. value_status가 confirmed이면 고시된 금액, calculated이면 빠진 줄을 같은 건물의 고시된 금액으로 계산한 것, provisional이면 고시 전 열람 금액, partial이면 둘이 섞인 것, unchecked이면 빠진 줄이 있는지 확인하지 못한 것, yearly_list이면 서울 지난 연도의 공개 금액입니다. 줄마다 original_std_value(원래 금액)와 calculated_std_value(계산된 금액, 없으면 null)를 나눠 돌려주고, 고시된 금액에는 가감산율이 이미 들어 있어 층별 감산을 다시 적용하면 안 됩니다. 한 호실이 여러 줄이면 줄별 금액과 합계를 돌려주며, 자료가 없으면 오류 대신 found=false와 "자료 없음"을 돌려주고 결과가 없는 경우도 정상 검색으로 과금합니다(입력 오류만 무과금). land_area(대지권 ㎡)를 보내면 개별공시지가 기준 토지분과 합계도 계산합니다.

- Endpoint: `https://apick.app/mcp/building-std-value` (Streamable HTTP)
- Registry: `app.apick/building-std-value`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-building-std-value https://apick.app/mcp/building-std-value \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-building-std-value": {
      "url": "https://apick.app/mcp/building-std-value",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `building_std_value` | 건축물 시가표준액 조회 | Look up the local-tax standard market price of a building unit (officetel, commercial unit, office) in Korea by address or PNU. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
