# APICK 사업자 대표자 일치 확인(예/아니오)

**Check whether a given name matches the registered representative of a Korean business (yes/no);....**

사업자등록번호와 대표자 이름으로 등록된 대표자와 일치하는지 예/아니오로 판정합니다. 공동대표는 한 명만 맞아도 일치입니다. 계약 상대방·입점 신청자 확인에 씁니다. 대표자 이름은 응답에 싣지 않습니다. 이름이 달라도(answer=아니오) 판정이 정상으로 끝났으므로 과금됩니다. 사업자를 찾지 못했거나 대표자명이 비어 있으면 과금되지 않습니다.

- Endpoint: `https://apick.app/mcp/biz-ceo-match` (Streamable HTTP)
- Registry: `app.apick/biz-ceo-match`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-biz-ceo-match https://apick.app/mcp/biz-ceo-match \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-biz-ceo-match": {
      "url": "https://apick.app/mcp/biz-ceo-match",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `biz_ceo_match` | 사업자 대표자 일치 확인(예/아니오) | Check whether a given name matches the registered representative of a Korean business (yes/no); the name on file is not returned. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
