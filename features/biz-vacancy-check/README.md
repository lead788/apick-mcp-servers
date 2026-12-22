# APICK 공실 위험 확인

**Judge whether recent business closures around a location exceed 10% of registered businesses..**

주소 또는 좌표와 반경·기간을 넣으면 반경 안 전체 사업장 대비 최근 폐업 사업장 비율을 계산해 10% 이상인지 예/아니오로 판정합니다. 상가 임대·출점 위험 검토에 씁니다. 폐업 스캔 결과를 읽었으면 과금됩니다. 반경 안에 사업장이 없으면 과금되지 않습니다.

- Endpoint: `https://apick.app/mcp/biz-vacancy-check` (Streamable HTTP)
- Registry: `app.apick/biz-vacancy-check`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-biz-vacancy-check https://apick.app/mcp/biz-vacancy-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-biz-vacancy-check": {
      "url": "https://apick.app/mcp/biz-vacancy-check",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `biz_vacancy_check` | 공실 위험 확인 | Judge whether recent business closures around a location exceed 10% of registered businesses. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
