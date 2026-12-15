# APICK 리콜·무상점검 대상 확인(예/아니오)

**Check whether a Korean vehicle is subject to any recall or free-inspection notice (yes/no with....**

차량번호 또는 차대번호로 이 차량이 리콜·무상점검 공지 대상인지 예/아니오로 판정하고 건수와 공지 제목을 알려 줍니다. 중고차 매입·정비 안내에 씁니다. 대상이 아니어도(아니오) 조회가 정상으로 끝났으므로 과금됩니다. 차량을 찾지 못했거나 조회에 실패하면 과금되지 않습니다. 수리(시정) 완료 여부는 알 수 없습니다. 대상이면 제작사 서비스센터에서 조치 여부를 확인하세요.

- Endpoint: `https://apick.app/mcp/vehicle-recall-check` (Streamable HTTP)
- Registry: `app.apick/vehicle-recall-check`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-vehicle-recall-check https://apick.app/mcp/vehicle-recall-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-vehicle-recall-check": {
      "url": "https://apick.app/mcp/vehicle-recall-check",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `vehicle_recall_check` | 리콜·무상점검 대상 확인(예/아니오) | Check whether a Korean vehicle is subject to any recall or free-inspection notice (yes/no with counts). | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
