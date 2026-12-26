# APICK 법인 등기 검색

**Find Korean corporate registry records by registration number, business number or company name.**

법인등록번호·사업자등록번호 또는 상호와 관할 등기소로 법인 등기 대상을 찾습니다. 법인 설립 전에 같은 상호가 이미 등기돼 있는지 확인할 수 있습니다. 개인사업자·미등록이면 결과가 없으며, 검색이 정상으로 끝났으면 결과가 없어도 40P가 차감됩니다.

- Endpoint: `https://apick.app/mcp/registry-corporate-search` (Streamable HTTP)
- Registry: `app.apick/registry-corporate-search`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-registry-corporate-search https://apick.app/mcp/registry-corporate-search \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-registry-corporate-search": {
      "url": "https://apick.app/mcp/registry-corporate-search",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `registry_corporate_search` | 법인 등기 검색 | Find corporate registry targets in Korea by 13-digit corporate registration number, 10-digit business number, or company name. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
