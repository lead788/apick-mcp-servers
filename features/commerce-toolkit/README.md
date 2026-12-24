# APICK Commerce Toolkit

**Commerce back office tools: parcel tracking, buyer checks, address, invoices, exports.**

쇼핑몰·주문 관리 개발 도구. 배송 조회, 주문자 연락처·주소 검사, 정산 계좌와 판매자 확인, 거래명세 파일 생성, 웹훅 서명 검증을 연결합니다.

- Endpoint: `https://apick.app/mcp/commerce-toolkit` (Streamable HTTP)
- Registry: `app.apick/commerce-toolkit`
- Tools: **13**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-commerce-toolkit https://apick.app/mcp/commerce-toolkit \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-commerce-toolkit": {
      "url": "https://apick.app/mcp/commerce-toolkit",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 13개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `parcel_tracking` | 택배 배송조회 | Track a Korean parcel in real time by carrier code and tracking number. | read |
| `parcel_tracking_auto` | 택배 배송조회(자동) | Track a Korean parcel in real time with automatic carrier detection from the tracking number alone. | read |
| `check_phone_valid` | 전화번호 유효성 검사 | Validate and format a phone number and check the carrier and line type. | read |
| `check_email_valid` | 이메일 유효성 검사 | Validate email syntax, MX availability, and free or disposable domain status. | read |
| `check_spam_number` | 스팸/광고/범죄 전화번호 조회 | Check whether a phone number has been reported for spam, advertising, or criminal use in Korea. | read |
| `search_juso` | 도로명주소 조회 | Search Korean road-name addresses by keyword. | read |
| `geo_address_cleanup` | 주소록 중복·권역 정비 | Group an address list into real sites and report duplicate rate, district distribution and unmatched addresses with alternatives. | read |
| `ecommerce_registration` | 통신판매업 신고 조회 | Look up every e-commerce (mail-order) business registration filed by a Korean business: registration number, trade name, representative, operating status, filing date, filing office and address. Active registrations... | read |
| `biz_invoice_ready` | 세금계산서 발행 가능 판정 | Check whether a Korean business (by registration number) can receive a tax invoice based on its tax type (yes/no). | read |
| `account_holder_match` | 계좌 예금주 일치 확인 | Check whether a given name matches the account holder name returned by Korean bank real-name verification. | read |
| `json_to_excel` | JSON 데이터 EXCEL 파일 변환 | Convert JSON data into an Excel (XLSX) file. JSON | read |
| `html_to_pdf` | HTML PDF 변환 | Render HTML code into a PDF file. HTML | read |
| `webhook_signature_verify` | 웹훅 서명 확인 | Verify a webhook HMAC-SHA256 signature against a secret, timestamp and body. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
