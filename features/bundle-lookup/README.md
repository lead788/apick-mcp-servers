# APICK Bundle Lookup

**One-call bundles for vendor, vehicle, address, real estate and disclosure checks in Korea.**

사업자·입찰·차량·주소·실거래가·증빙 진위·공시를 묶음 한 번 호출로 확인합니다. 구성원마다 성공·실패가 나뉘어 돌아옵니다.

- Endpoint: `https://apick.app/mcp/bundle-lookup` (Streamable HTTP)
- Registry: `app.apick/bundle-lookup`
- Tools: **8**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-bundle-lookup https://apick.app/mcp/bundle-lookup \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-bundle-lookup": {
      "url": "https://apick.app/mcp/bundle-lookup",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 8개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `business_basic_bundle` | 사업자 기본 확인 묶음 | Vendor basics in one call: business status, e-commerce registration and debarment check. | read |
| `company_bid_bundle` | 기업·입찰 확인 묶음 | Company and public bid check in one call. | read |
| `corporate_disclosure_bundle` | 공시·재무 묶음 | Corporate disclosures, company profile and financial statements in one call. | read |
| `doc_verify_bundle` | 증빙 문서 진위 묶음 | Verify registry documents and tax certificates in one call. | read |
| `address_geo_bundle` | 주소·좌표 정리 묶음 | Address standardisation, reverse geocoding and address comparison in one call. | read |
| `address_realestate_bundle` | 주소·실거래가 묶음 | Address cleanup plus real estate trade and rent prices in one call. | read |
| `realestate_bundle` | 매매·전월세 실거래가 묶음 | Real estate trade and rent prices for a district and month in one call. | read |
| `vehicle_identity_bundle` | 차량 공적 확인 묶음 | Vehicle checks in one call: recall, unpaid toll and vehicle tax estimate. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
