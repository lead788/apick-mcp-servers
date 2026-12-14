# APICK 사업자 통합 검색

**Search Korean businesses by name, CEO, address, industry, phone, email, status, founding date,....**

사업자명·대표자명·주소·업종·전화·이메일·사업자상태·개업일·종업원 규모·연락처 종류 조건으로 사업자를 검색합니다. 조건을 하나 이상 보내야 하며 여러 조건은 AND 로 묶입니다. 한 페이지 10건, 최대 1000페이지. 상세 정보는 items[].biz_no 로 biz_detail 을 호출합니다.

- Endpoint: `https://apick.app/mcp/biz-search` (Streamable HTTP)
- Registry: `app.apick/biz-search`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-biz-search https://apick.app/mcp/biz-search \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-biz-search": {
      "url": "https://apick.app/mcp/biz-search",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `biz_search` | 사업자 통합 검색 | Search Korean businesses by name, CEO, address, industry, phone, email, status, founding date, size and contact type. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
