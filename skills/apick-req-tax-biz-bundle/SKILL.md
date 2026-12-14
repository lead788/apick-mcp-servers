---
name: apick-req-tax-biz-bundle
description: "사업자 국세 통합조회를 위한 본인 간편인증을 요청합니다. products 로 조회할 상품을 고르면 고른 상품만 승인 한 번으로 실행하고, 단가는 고른 상품 단가의 합입니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_hometax_biz_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. Use when the user asks for: 사업자 국세 통합조회 인증 요청, req tax biz bundle. (APICK MCP: APICK Korean API: req tax biz bundle)"
---

# APICK 사업자 국세 통합조회 인증 요청

사업자 국세 통합조회를 위한 본인 간편인증을 요청합니다. products 로 조회할 상품을 고르면 고른 상품만 승인 한 번으로 실행하고, 단가는 고른 상품 단가의 합입니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_hometax_biz_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-req-tax-biz-bundle https://apick.app/mcp/req-tax-biz-bundle \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `req_hometax_biz_bundle`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `req_hometax_biz_bundle` — 사업자 국세 통합조회 인증 요청

## 입력과 호출 예시

### `req_hometax_biz_bundle` — 사업자 국세 통합조회 인증 요청

사업자 국세 통합조회를 위한 본인 간편인증을 요청합니다. products 로 조회할 상품을 고르면 고른 상품만 승인 한 번으로 실행하고, 단가는 고른 상품 단가의 합입니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_hometax_biz_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 본인 이름 |
| `birthDate` | string | 필수 | 생년월일 8자리 (YYYYMMDD) |
| `phone` | string | 필수 | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | string | 필수 | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | string | 선택 | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수이며, 빠지거나 허용값이 아니면 인증 요청 없이 400으로 거절합니다. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `products` | array | 필수 | 조회할 상품 키 (1개 이상). business_sales·business_purchase·business_registration_cert·vat_tax_base_cert·financial_statement_cert·closure_cert·tax_clearance_cert·etax_sales_list·etax_purchase_list·etax_sales_summary·etax_purchase_summary·etax_stats·etax_client_list·etax_item_list·etax_status |
| `business_no` | string | 필수 | 사업자등록번호 10자리 (숫자만) |
| `businessYear` | string | 선택 | 사업자 매출·매입 조회 연도 4자리 (생략 시 최근) |
| `year` | string | 선택 | 증명·전자세금계산서 귀속연도 4자리 |
| `period` | string | 선택 | 부가가치세 과세기간 (1=1기·2=2기·all=연간) |
| `cert_type` | string | 선택 | 납세증명서 종류 (서버 공통코드) |
| `use_purpose` | string | 선택 | 사용용도 코드 2자리 |
| `submit_to` | string | 선택 | 제출처 코드 2자리 |
| `delivery` | string | 선택 | 교부방법 (06 프린터·10 화면·04 팩스·12 전자문서지갑) |
| `format` | string | 선택 | 증명 응답 형식 (생략 시 both) |
| `quantity` | integer | 선택 | 발급 희망 수량 (1~5, 생략 시 1) |
| `start_month` | string | 선택 | 조회 시작 월 (01~12) |
| `end_month` | string | 선택 | 조회 종료 월 (01~12) |
| `itrf_cd` | string | 선택 | 증명 발급 사유 코드 (서버 공통코드) |
| `issuance` | string | 선택 | 증명 발급 구분 (서버 공통코드) |
| `engl_yn` | string | 선택 | 영문 증명 여부 (Y/N, 생략 시 N) |
| `from` | string | 선택 | 전자세금계산서 조회 시작일 (YYYY-MM-DD) |
| `to` | string | 선택 | 전자세금계산서 조회 종료일 (YYYY-MM-DD) |
| `keyword` | string | 선택 | 거래처·품목 검색어 (선택) |
| `agreed` | boolean | 선택 | 대표자 본인 확인 동의. bind_id 가 없으면 true 여야 접수되며, 빠지면 인증을 보내지 않고 무과금으로 거절 |
| `bind_id` | string | 선택 | 이전 사업자 조회 결과의 bind_id (같은 계정·같은 사업자등록번호, 90일 이내면 agreed 없이 접수) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_hometax_biz_bundle \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>","products":[],"business_no":"<business_no>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
