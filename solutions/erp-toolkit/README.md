# APICK ERP Toolkit

ERP 개발 필수 도구. 거래처 등록·검증, 지급 계좌 확인, 주소 정제, 환율·영업일, 증빙 판독, 전표·보고서 파일 생성을 한 서버로 연결합니다.

**도구 27개** · MCP `https://apick.app/mcp/erp-toolkit` · Registry `app.apick/erp-toolkit`

## 이런 화면을 만들 때 씁니다

| 업무 화면 | 하는 일 | 도구 |
| --- | --- | --- |
| 거래처 마스터 등록 | 사업자번호로 상태·상호를 채우고 대표자 대조 | `biz_detail` `biz_ceo_match` `biz_active_check` `business_doc_ocr` |
| 매입·발행 전 점검 | 휴폐업·과세 유형, 제3자 발행 여부, 제재 업체 확인 | `biz_invoice_ready` `tax_invoice_third_party_check` `debarred_check` `sanctions_screening` |
| 지급·수금 | 예금주 대조, 은행 코드, 1원 인증 | `account_holder_match` `account_realname` `bank_code` `transfer_1won` |
| 주소·배송지 | 주소 검색과 일괄 정제, 좌표 변환 | `search_juso` `geo_address_cleanup` `geocode` |
| 마감·정산 | 환율, 공휴일(영업일 계산) | `exchange_rate` `holiday_info` |
| 전표·보고서 | 엑셀·PDF 생성, PDF 병합, 첨부 문서 텍스트화 | `json_to_excel` `html_to_pdf` `pdf_merge` `file_to_markdown` |
| 거래처 실사 | 거래처 준법 보고서, 공시·재무, 온보딩 묶음 | `counterparty_compliance_report` `pkg_partner_onboarding` `business_basic_bundle` `doc_verify_bundle` `dart_company` `corp_finance` |

## 1. 코딩 에이전트에 MCP 연결

```bash
claude mcp add --transport http apick-erp-toolkit https://apick.app/mcp/erp-toolkit \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-erp-toolkit": {
      "url": "https://apick.app/mcp/erp-toolkit",
      "headers": {"Authorization":"Bearer ${APICK_API_KEY}"}
    }
  }
}
```

인증키는 [apick.app](https://apick.app) 가입 후 발급합니다(가입 시 1,000포인트 무료). `tools/list` 는 키 없이 동작합니다.

## 2. 지시문 붙이기

[AGENTS.md](AGENTS.md) 내용을 프로젝트의 `AGENTS.md` 또는 `CLAUDE.md` 에 붙여 넣으면, 에이전트가 업무 화면에 맞는 도구를 고르고 키·과금·개인정보 규칙을 지키며 코드를 씁니다.

## 3. 스킬로 설치

```bash
npx skills add lead788/apick-mcp-servers --skill apick-erp-toolkit
```
```
/plugin marketplace add lead788/apick-mcp-servers
/plugin install apick-erp-toolkit@apick
```

## 4. 연동 코드

- [examples/apick.mjs](examples/apick.mjs) — Node.js 18+
- [examples/apick.py](examples/apick.py) — Python 3.9+

두 예제 모두 **무료 테스트 경로**로 먼저 실행됩니다(고정 예시 응답, 포인트 차감 없음). 실제 조회는 `APICK_LIVE=1` 로 켭니다.

```bash
APICK_API_KEY=... node examples/apick.mjs
```

연동 가이드: https://apick.app/dev_guide/mcp · [다른 업무 묶음](../README.md)
