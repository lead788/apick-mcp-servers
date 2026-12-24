# APICK ERP Toolkit

**ERP development tools: vendor master, account check, address, FX, holidays, documents.**

ERP 개발 필수 도구. 거래처 등록·검증, 지급 계좌 확인, 주소 정제, 환율·영업일, 증빙 판독, 전표·보고서 파일 생성을 한 서버로 연결합니다.

- Endpoint: `https://apick.app/mcp/erp-toolkit` (Streamable HTTP)
- Registry: `app.apick/erp-toolkit`
- Tools: **27**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-erp-toolkit https://apick.app/mcp/erp-toolkit \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-erp-toolkit": {
      "url": "https://apick.app/mcp/erp-toolkit",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 27개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `biz_detail` | 사업자 정보 조회 | Look up general status information of a Korean business by its 10-digit business registration number. | read |
| `biz_ceo_match` | 사업자 대표자 일치 확인(예/아니오) | Check whether a given name matches the registered representative of a Korean business (yes/no); the name on file is not returned. | read |
| `biz_active_check` | 사업자 정상 영업 확인(예/아니오) | Check whether a Korean business (by registration number) is currently active rather than suspended or closed (yes/no). | read |
| `business_doc_ocr` | 사업자 서류 판독(OCR) | Read a Korean business registration certificate, e-commerce (mail-order) business registration certificate, corporate registry certificate or seal certificate image and return each field (registration number,... | read |
| `biz_invoice_ready` | 세금계산서 발행 가능 판정 | Check whether a Korean business (by registration number) can receive a tax invoice based on its tax type (yes/no). | read |
| `tax_invoice_third_party_check` | 전자세금계산서 발급사실 확인 | Verify the issuance of a Korean electronic tax invoice or e-statement ( | read |
| `debarred_check` | 부정당 제재 여부 확인(예/아니오) | Check whether a Korean business (by registration number) is under a public-procurement debarment sanction (yes/no). | read |
| `sanctions_screening` | 제재명단 조회(AML 스크리닝) | Screen a name against public sanctions lists for AML / counterparty due diligence. | read |
| `account_holder_match` | 계좌 예금주 일치 확인 | Check whether a given name matches the account holder name returned by Korean bank real-name verification. | read |
| `account_realname` | 계좌 예금주 실명 조회 | Look up the account holder name of a Korean bank account. | read |
| `bank_code` | 은행코드 조회 | List Korean bank codes and names. | read |
| `transfer_1won` | 1원 인증 | Send a 1 KRW verification deposit to a Korean bank account and return the 4-character verification code printed on the transaction. | action |
| `search_juso` | 도로명주소 조회 | Search Korean road-name addresses by keyword. | read |
| `geo_address_cleanup` | 주소록 중복·권역 정비 | Group an address list into real sites and report duplicate rate, district distribution and unmatched addresses with alternatives. | read |
| `geocode` | 주소·필지 입지 분석 | Resolve a Korean address into a parcel and analyze its location: PNU breakdown, administrative codes, official land price per square meter and coordinate. | read |
| `exchange_rate` | 환율 조회(월평균·연평균·일별) | Monthly and yearly average exchange rates, plus daily base rates, against the Korean won (KRW) for about 50 major currencies. | read |
| `holiday_info` | 공휴일 조회 | Look up Korean public holidays for a given year and month. | read |
| `json_to_excel` | JSON 데이터 EXCEL 파일 변환 | Convert JSON data into an Excel (XLSX) file. JSON | read |
| `html_to_pdf` | HTML PDF 변환 | Render HTML code into a PDF file. HTML | read |
| `pdf_merge` | PDF 파일 합치기 | Merge two PDF files into one. | read |
| `file_to_markdown` | 파일을 Markdown으로 변환 | Convert a document file to Markdown text. | read |
| `counterparty_compliance_report` | 거래처 컴플라이언스 리포트 | Build a counterparty compliance report for a Korean company. | read |
| `pkg_partner_onboarding` | 거래처 온보딩 점검 묶음(영업·대표자·제재) | One-call Korean business partner onboarding check: active status, representative name match and public-procurement debarment. | read |
| `business_basic_bundle` | 사업자 기본 확인 묶음 | Vendor basics in one call: business status, e-commerce registration and debarment check. | read |
| `doc_verify_bundle` | 증빙 문서 진위 묶음 | Verify registry documents and tax certificates in one call. | read |
| `dart_company` | 기업 스냅샷 | Build a Korean company snapshot: profile with listing status and age, recent 90-day disclosure events and risk flags. | read |
| `corp_finance` | 기업 재무정보 | Get a company financial package by corporate registration number and year. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
