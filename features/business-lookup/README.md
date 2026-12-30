# APICK Business Lookup

**Korean business registration lookup, venture and e-commerce status, tax certificate checks.**

사업자등록번호로 사업자 상태·상세를 조회하고, 벤처·통신판매 신고, 세금 증빙 진위, 입찰 제재 업체를 확인합니다.

- Endpoint: `https://apick.app/mcp/business-lookup` (Streamable HTTP)
- Registry: `app.apick/business-lookup`
- Tools: **16**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-business-lookup https://apick.app/mcp/business-lookup \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-business-lookup": {
      "url": "https://apick.app/mcp/business-lookup",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 16개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `biz_detail` | 사업자 정보 조회 | Look up general status information of a Korean business by its 10-digit business registration number. | read |
| `venture_biz_info` | 벤처기업 정보조회 | Look up venture company information of a Korean business, including financial statements and investment data. | read |
| `ecommerce_registration` | 통신판매업 신고 조회 | Look up every e-commerce (mail-order) business registration filed by a Korean business: registration number, trade name, representative, operating status, filing date, filing office and address. Active registrations... | read |
| `biz_license_lookup` | 사업자 인허가 조회 | Look up Korean local government licenses (general restaurants or e-commerce registrations) by business name and region. | read |
| `debarred_company` | 부정당제재 업체 조회 | Check whether a Korean business registration number currently has active debarment sanctions in public procurement, with sanction details. | read |
| `debarred_check` | 부정당 제재 여부 확인(예/아니오) | Check whether a Korean business (by registration number) is under a public-procurement debarment sanction (yes/no). | read |
| `biz_active_check` | 사업자 정상 영업 확인(예/아니오) | Check whether a Korean business (by registration number) is currently active rather than suspended or closed (yes/no). | read |
| `biz_ceo_match` | 사업자 대표자 일치 확인(예/아니오) | Check whether a given name matches the registered representative of a Korean business (yes/no); the name on file is not returned. | read |
| `biz_invoice_ready` | 세금계산서 발행 가능 판정 | Check whether a Korean business (by registration number) can receive a tax invoice based on its tax type (yes/no). | read |
| `biz_registry_summary` | 법인등기 요약 | Summarize an already-issued Korean corporate registry document (name, head office, capital, officer count) without re-issuing it. | read |
| `pkg_partner_onboarding` | 거래처 온보딩 점검 묶음(영업·대표자·제재) | One-call Korean business partner onboarding check: active status, representative name match and public-procurement debarment. | read |
| `tax_cert_verify` | 국세 증명서 원본 확인 | Verify a Korean tax certificate by the issuance number printed on it. | read |
| `tax_invoice_third_party_check` | 전자세금계산서 발급사실 확인 | Verify the issuance of a Korean electronic tax invoice or e-statement ( | read |
| `counterparty_compliance_report` | 거래처 컴플라이언스 리포트 | Build a counterparty compliance report for a Korean company. | read |
| `scourt_case` | 법원 사건 조회 | Look up a Korean court case by court, case number and party name. | read |
| `sanctions_screening` | 제재명단 조회(AML 스크리닝) | Screen a name against public sanctions lists for AML / counterparty due diligence. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
