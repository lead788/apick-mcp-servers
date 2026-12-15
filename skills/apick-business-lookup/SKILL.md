---
name: apick-business-lookup
description: "사업자등록번호로 사업자 상태·상세를 조회하고, 벤처·통신판매 신고, 세금 증빙 진위, 입찰 제재 업체를 확인합니다. Use when the user asks for: 사업자조회, 사업자등록번호, 휴폐업, 벤처확인, 통신판매업, 부정당업자. (APICK MCP: Korean business registration lookup, venture and e-commerce status, tax certificate checks)"
---

# APICK Business Lookup

사업자등록번호로 사업자 상태·상세를 조회하고, 벤처·통신판매 신고, 세금 증빙 진위, 입찰 제재 업체를 확인합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-business-lookup https://apick.app/mcp/business-lookup \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `biz_detail`, `venture_biz_info`, `ecommerce_registration`, `debarred_company`, `debarred_check`, `tax_cert_verify` 외 2개.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `biz_detail` — 사업자 정보 조회
- `venture_biz_info` — 벤처기업 정보조회
- `ecommerce_registration` — 통신판매업 신고 조회
- `debarred_company` — 부정당제재 업체 조회
- `debarred_check` — 부정당 제재 여부 확인(예/아니오)
- `tax_cert_verify` — 국세 증명서 원본 확인
- `tax_invoice_third_party_check` — 전자세금계산서 발급사실 확인
- `counterparty_compliance_report` — 거래처 컴플라이언스 리포트

## 입력과 호출 예시

### `biz_detail` — 사업자 정보 조회

Look up general status information of a Korean business by its 10-digit business registration number. 사업자등록번호로 해당 사업자의 일반 현황 정보(대표자, 주소, 직원수, 설립일, 업종, 업태, 종목, 연락처, 사업자상태, 과세유형 등)를 조회합니다. 법인은 financial_info=Y 로 기업재무정보(요약재무제표·재무상태표·손익계산서)를 추가 요금 없이 함께 받을 수 있습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `biz_no` | string | 필수 | 사업자등록번호 (숫자 10자리, 하이픈 제외, 예: 1234567890) |
| `financial_info` | string | 선택 | Y 이면 법인의 기업재무정보(최근 3개 사업연도 요약재무제표, 최근 사업연도 재무상태표·손익계산서)를 기업재무정보 필드에 함께 반환합니다. 법인만 제공되며 추가 요금은 없습니다. 재무정보가 없으면 기업재무정보.조회결과=N 과 사유코드를 반환합니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/biz_detail \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"biz_no":"<biz_no>"}'
```

### `venture_biz_info` — 벤처기업 정보조회

Look up venture company information of a Korean business, including financial statements and investment data. 벤처기업을 대상으로 사업자 정보, 대차대조표, 손익계산서, 투자정보, 벤처기업확인정보를 조회합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `biz_no` | string | 필수 | 사업자등록번호 (숫자 10자리, 하이픈 제외) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/venture_biz_info \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"biz_no":"<biz_no>"}'
```

### `ecommerce_registration` — 통신판매업 신고 조회

Look up every e-commerce (mail-order) business registration filed by a Korean business: registration number, trade name, representative, operating status, filing date, filing office and address. Active registrations come first. 사업자등록번호로 통신판매업 신고 이력 전부(신고번호·상호·대표자·운영상태·신고일자·신고기관·소재지)를 조회합니다. 정상영업 신고가 앞에 오며, 이력이 없으면 count 0 이고 이때도 정상 조회로 과금됩니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `biz_no` | string | 필수 | 사업자등록번호 10자리 (하이픈 포함 가능, 예: 1234567890) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/ecommerce_registration \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"biz_no":"<biz_no>"}'
```

### `debarred_company` — 부정당제재 업체 조회

Check whether a Korean business registration number currently has active debarment sanctions in public procurement, with sanction details. 사업자등록번호로 조회 시점에 유효한 부정당제재 여부를 확인합니다. 만료·해제 이력은 제공하지 않으며, 제재가 없으면 no_active_sanctions 로 정상 응답합니다. 응답은 business_no·checked_at·status·count·sanctions(number·name·agency·start_date·end_date·basis) 입니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `bizno` | string | 필수 | 사업자등록번호 10자리 (하이픈 허용) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/debarred_company \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"bizno":"<bizno>"}'
```

### `debarred_check` — 부정당 제재 여부 확인(예/아니오)

Check whether a Korean business (by registration number) is under a public-procurement debarment sanction (yes/no). 사업자등록번호로 공공조달 부정당제재 대상인지 예/아니오로 판정하고 제재 건수를 알려 줍니다. 조달·구매 거래처 등록과 입찰 참가 자격 확인에 씁니다. 제재가 없어도(아니오) 조회가 정상으로 끝났으므로 과금됩니다. 조회에 실패하면 과금되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `bizno` | string | 필수 | 사업자등록번호 10자리(하이픈 허용) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/debarred_check \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"bizno":"<bizno>"}'
```

### `tax_cert_verify` — 국세 증명서 원본 확인

Verify a Korean tax certificate by the issuance number printed on it. 증명서에 인쇄된 발급번호(14자리)와 등록번호(주민 앞 6자리·사업자 10자리)로 납세증명서·소득금액증명·사업자등록증명 등 발급 사실을 확인합니다. 확인 결과는 verified(true 발급 사실 확인, false 발급 이력 없음)로 응답하며 증명서 원문은 돌려주지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `cert_no` | string | 필수 | 증명서의 발급번호 14자리. 연계문서는 첫 자리 T (예: 20260101123456) |
| `txpr_no` | string | 필수 | 등록번호 — 주민등록번호 앞 6자리(개인) 또는 사업자등록번호 10자리 |
| `txpr_clsf` | string | 선택 | 납세자 구분. 01 개인 02 사업자 (기본: 등록번호 길이로 자동 판정) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/tax_cert_verify \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"cert_no":"<cert_no>","txpr_no":"<txpr_no>"}'
```

### `tax_invoice_third_party_check` — 전자세금계산서 발급사실 확인

Verify the issuance of a Korean electronic tax invoice or e-statement (제3자 발급사실 조회). 공급자 사업자등록번호·공급받는자 등록번호·승인번호·작성일자·공급가액으로 전자세금계산서·전자계산서 발급 사실을 확인합니다. 확인 결과는 verified(true 발급 사실 확인, false 발급 이력 없음)로 응답하며 원문은 돌려주지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `splr_no` | string | 필수 | 공급자 사업자등록번호 10자리 |
| `dmnr_no` | string | 필수 | 공급받는자 등록번호 — 사업자 10자리 또는 주민 13자리 |
| `etan` | string | 필수 | 승인번호(24자리 이상, 공백·하이픈 제거 후 사용) |
| `wrt_dt` | string | 필수 | 작성일자 YYYYMMDD |
| `sum_amt` | string | 필수 | 공급가액(원, 숫자만) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/tax_invoice_third_party_check \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"splr_no":"<splr_no>","dmnr_no":"<dmnr_no>","etan":"<etan>","wrt_dt":"<wrt_dt>","sum_amt":"<sum_amt>"}'
```

### `counterparty_compliance_report` — 거래처 컴플라이언스 리포트

Build a counterparty compliance report for a Korean company. 사업자등록번호(bizno)·기업 고유번호(corp_code)·기업명(name) 중 하나로 사업자 상태, 제재 명단 대조, 기업 개황을 한 번에 조회해 위험 등급과 근거를 돌려줍니다. 확인하지 못한 항목은 warnings에 표시합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `bizno` | string | 선택 | 사업자등록번호 10자리 |
| `corp_code` | string | 선택 | 기업 고유번호 8자리 |
| `name` | string | 선택 | 기업명 |
| `country` | string | 선택 | 제재 명단 기준 국가 코드, 기본 KR |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/counterparty_compliance_report \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
