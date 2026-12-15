# APICK 건물 용도 확인(주거용·근생 여부)

**Check from the Korean building register whether a building or unit is residential....**

건축물대장의 주용도로 주거용(단독·공동주택)인지, 근린생활시설(근생)·오피스텔인지 판정합니다. 전세 계약·대출 심사 전에 '근생빌라'를 가려낼 때 씁니다. 동·호를 주면 그 호실의 전유 용도로, 주지 않으면 건물(동)별 주용도로 판정합니다. 주거용이 아니어도(근생·오피스텔) 조회가 정상으로 끝났으므로 과금됩니다. 대장을 찾지 못했거나 용도가 비어 있으면 과금되지 않습니다. 한 필지에 주거동과 상가동이 함께 있는데 동을 지정하지 않으면 판정하지 않고(과금 없음) 지정할 수 있는 동 이름을 알려 줍니다. 보일러실·기계실 같은 부속건축물은 판정에서 뺍니다.

- Endpoint: `https://apick.app/mcp/building-use-check` (Streamable HTTP)
- Registry: `app.apick/building-use-check`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-building-use-check https://apick.app/mcp/building-use-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-building-use-check": {
      "url": "https://apick.app/mcp/building-use-check",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `building_use_check` | 건물 용도 확인(주거용·근생 여부) | Check from the Korean building register whether a building or unit is residential (house/apartment) or a neighborhood facility/officetel. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
