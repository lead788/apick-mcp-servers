# APICK 임대인 국세 체납 확인 접수

**APICK Korean API: req landlord tax arrears check.**

임대인 국세 체납 확인을 접수합니다. 이용자 본인인증 없이 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. 접수 과금이 발생하므로 입력값을 사용자에게 확인한 뒤 호출하세요. 응답의 transactionId 를 저장하고 1~2분 뒤 get_landlord_tax_arrears_check에 전달하세요. 같은 대상을 반복 접수하지 마세요.

- Endpoint: `https://apick.app/mcp/req-landlord-tax-arrears-check` (Streamable HTTP)
- Registry: `app.apick/req-landlord-tax-arrears-check`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-req-landlord-tax-arrears-check https://apick.app/mcp/req-landlord-tax-arrears-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-req-landlord-tax-arrears-check": {
      "url": "https://apick.app/mcp/req-landlord-tax-arrears-check",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `req_landlord_tax_arrears_check` | 임대인 국세 체납 확인 접수 | 임대인 국세 체납 확인을 접수합니다. 이용자 본인인증 없이 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. 접수 과금이 발생하므로 입력값을 사용자에게 확인한 뒤 호출하세요. 응답의 transactionId 를 저장하고 1~2분 뒤 get_landlord_tax_arrears_check에 전달하세요. 같은 대상을 반복 접수하지 마세요. | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
