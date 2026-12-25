# APICK 차량 부품 적용성 확인

**Check whether an OEM part number fits a specific vehicle using structured fitment data..**

품번과 차량(차명·연식, 선택 제조사·엔진·바디·트림)을 넣으면 적합·부적합·확인불가로 판정하고 근거가 된 적용성 원문(연식 범위·엔진·바디·트림)을 돌려줍니다. 판정 결과가 나오면(적합·부적합·확인불가) 정상 검색으로 과금됩니다(입력 오류만 무과금).

- Endpoint: `https://apick.app/mcp/vehicle-part-fit` (Streamable HTTP)
- Registry: `app.apick/vehicle-part-fit`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-vehicle-part-fit https://apick.app/mcp/vehicle-part-fit \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-vehicle-part-fit": {
      "url": "https://apick.app/mcp/vehicle-part-fit",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `vehicle_part_fit` | 차량 부품 적용성 확인 | Check whether an OEM part number fits a specific vehicle using structured fitment data. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
