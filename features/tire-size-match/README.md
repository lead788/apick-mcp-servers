# APICK 타이어 규격 일치 확인

**Check whether a tire size matches the vehicle specification for a model..**

차종 제원에서 타이어 규격을 찾아 입력한 규격과 같은지 예/아니오로 답합니다. 타이어 교체·구매 전 규격 확인에 씁니다. 차종 제원의 타이어 규격과 대조했으면 과금됩니다. 차종을 찾지 못하면 과금되지 않습니다.

- Endpoint: `https://apick.app/mcp/tire-size-match` (Streamable HTTP)
- Registry: `app.apick/tire-size-match`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-tire-size-match https://apick.app/mcp/tire-size-match \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-tire-size-match": {
      "url": "https://apick.app/mcp/tire-size-match",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `tire_size_match` | 타이어 규격 일치 확인 | Check whether a tire size matches the vehicle specification for a model. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
