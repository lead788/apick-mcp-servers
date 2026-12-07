# APICK Tax Certificates

**Business tax certificate and tax document bundles for individuals and businesses.**

개인·사업자 세무 증빙서류(사업자 증빙 묶음, 세무 서류 묶음)를 발급·조회합니다.

- Endpoint: `https://apick.app/mcp/tax-certificates` (Streamable HTTP)
- Registry: `app.apick/tax-certificates`
- Tools: **6**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-tax-certificates https://apick.app/mcp/tax-certificates \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-tax-certificates": {
      "url": "https://apick.app/mcp/tax-certificates",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 6개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `req_business_cert_bundle` | 사업자 증빙서류 통합발급 인증 요청 | 사업자 증빙서류 통합발급을 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 증명 3종을 차례로 발급합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_business_cert_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을... | action |
| `get_business_cert_bundle` | 사업자 증빙서류 통합발급 결과 | req_business_cert_bundle | action |
| `req_hometax_bundle` | 개인 국세 통합조회 인증 요청 | 개인 국세 통합조회를 위한 본인 간편인증을 요청합니다. products 로 조회할 상품을 고르면 고른 상품만 승인 한 번으로 실행하고, 단가는 고른 상품 단가의 합입니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_hometax_bundle에... | action |
| `get_hometax_bundle` | 개인 국세 통합조회 결과 | req_hometax_bundle | action |
| `req_hometax_biz_bundle` | 사업자 국세 통합조회 인증 요청 | 사업자 국세 통합조회를 위한 본인 간편인증을 요청합니다. products 로 조회할 상품을 고르면 고른 상품만 승인 한 번으로 실행하고, 단가는 고른 상품 단가의 합입니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_hometax_biz_bundle에... | action |
| `get_hometax_biz_bundle` | 사업자 국세 통합조회 결과 | req_hometax_biz_bundle | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
