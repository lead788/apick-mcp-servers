# APICK 차대번호 해독 확인

**APICK Korean API: vin decode check.**

Decode a 17-character VIN into maker, country and model-year code. 17자리 차대번호를 해독해 제조사·국가·연식 코드를 예/아니오 봉투로 돌려줍니다. 중고차 시세·부품 조회 전 차종 확인에 씁니다. 17자리 차대번호를 해독했으면 과금됩니다. 형식이 맞지 않으면 판정하지 않고 과금되지 않습니다.

- Endpoint: `https://apick.app/mcp/vin-decode-check` (Streamable HTTP)
- Registry: `app.apick/vin-decode-check`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-vin-decode-check https://apick.app/mcp/vin-decode-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-vin-decode-check": {
      "url": "https://apick.app/mcp/vin-decode-check",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `vin_decode_check` | 차대번호 해독 확인 | Decode a 17-character VIN into maker, country and model-year code. 17 | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
