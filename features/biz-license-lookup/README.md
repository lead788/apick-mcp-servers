# APICK 사업자 인허가 조회

**Look up Korean local government licenses (general restaurants or e-commerce registrations) by....**

상호명과 지역(선택)으로 일반음식점·통신판매업 인허가를 조회해 영업 상태·허가일·업종·주소·관리번호를 정리합니다. 조건에 맞는 인허가가 없으면 과금되지 않습니다. 상호명은 정확히 일치하지 않아도 포함된 글자로 찾습니다. 지역을 함께 넣으면 결과가 좁혀집니다. 인허가 명부는 지자체 갱신 주기에 따라 실제 영업 상태와 차이가 있을 수 있습니다. 검색 결과가 120건을 넘으면 일부만 살펴봅니다. 상호명이나 지역을 더 구체적으로 넣어 주세요. 조건에 맞는 인허가가 없거나 조회에 실패하면 포인트가 차감되지 않습니다.

- Endpoint: `https://apick.app/mcp/biz-license-lookup` (Streamable HTTP)
- Registry: `app.apick/biz-license-lookup`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-biz-license-lookup https://apick.app/mcp/biz-license-lookup \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-biz-license-lookup": {
      "url": "https://apick.app/mcp/biz-license-lookup",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `biz_license_lookup` | 사업자 인허가 조회 | Look up Korean local government licenses (general restaurants or e-commerce registrations) by business name and region. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
