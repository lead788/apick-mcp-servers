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

3. 사용자의 요청에 맞는 도구를 고릅니다: `biz_detail`, `venture_biz_info`, `ecommerce_registration`, `biz_license_lookup`, `debarred_company`, `debarred_check` 외 10개.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `biz_detail` — 사업자 정보 조회
- `venture_biz_info` — 벤처기업 정보조회
- `ecommerce_registration` — 통신판매업 신고 조회
- `biz_license_lookup` — 사업자 인허가 조회
- `debarred_company` — 부정당제재 업체 조회
- `debarred_check` — 부정당 제재 여부 확인(예/아니오)
- `biz_active_check` — 사업자 정상 영업 확인(예/아니오)
- `biz_ceo_match` — 사업자 대표자 일치 확인(예/아니오)
- `biz_invoice_ready` — 세금계산서 발행 가능 판정
- `biz_registry_summary` — 법인등기 요약
- `pkg_partner_onboarding` — 거래처 온보딩 점검 묶음(영업·대표자·제재)
- `tax_cert_verify` — 국세 증명서 원본 확인
- `tax_invoice_third_party_check` — 전자세금계산서 발급사실 확인
- `counterparty_compliance_report` — 거래처 컴플라이언스 리포트
- `scourt_case` — 법원 사건 조회
- `sanctions_screening` — 제재명단 조회(AML 스크리닝)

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

### `biz_license_lookup` — 사업자 인허가 조회

Look up Korean local government licenses (general restaurants or e-commerce registrations) by business name and region. 상호명과 지역(선택)으로 일반음식점·통신판매업 인허가를 조회해 영업 상태·허가일·업종·주소·관리번호를 정리합니다. 조건에 맞는 인허가가 없으면 과금되지 않습니다. 상호명은 정확히 일치하지 않아도 포함된 글자로 찾습니다. 지역을 함께 넣으면 결과가 좁혀집니다. 인허가 명부는 지자체 갱신 주기에 따라 실제 영업 상태와 차이가 있을 수 있습니다. 검색 결과가 120건을 넘으면 일부만 살펴봅니다. 상호명이나 지역을 더 구체적으로 넣어 주세요. 조건에 맞는 인허가가 없거나 조회에 실패하면 포인트가 차감되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 찾을 상호명입니다. 1글자 이상이며 상호명에 포함된 글자로 찾습니다. 예: 김밥 |
| `kind` | string | 선택 | 인허가 종류입니다. restaurant(일반음식점, 기본) 또는 ecommerce(통신판매업)입니다. |
| `region` | string | 선택 | 지역(시·군·구 또는 도로명·지번 주소 일부)입니다. 예: 강남구 |
| `status` | string | 선택 | 영업 상태 조건입니다. open(영업 중, 기본)·closed(폐업)·all(전체)입니다. |
| `limit` | integer | 선택 | 돌려받을 최대 건수(1~30, 기본 10)입니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/biz_license_lookup \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>"}'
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

### `biz_active_check` — 사업자 정상 영업 확인(예/아니오)

Check whether a Korean business (by registration number) is currently active rather than suspended or closed (yes/no). 사업자등록번호로 지금 정상 영업 중(계속사업자)인지, 휴업·폐업 상태인지 예/아니오로 판정합니다. 거래처 등록·대금 지급·입점 심사 전에 씁니다. 휴업·폐업이어도(answer=아니오) 판정이 정상으로 끝났으므로 과금됩니다. 사업자를 찾지 못했거나 상태를 확인하지 못하면 과금되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `bizno` | string | 필수 | 사업자등록번호 10자리(하이픈 허용) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/biz_active_check \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"bizno":"<bizno>"}'
```

### `biz_ceo_match` — 사업자 대표자 일치 확인(예/아니오)

Check whether a given name matches the registered representative of a Korean business (yes/no); the name on file is not returned. 사업자등록번호와 대표자 이름으로 등록된 대표자와 일치하는지 예/아니오로 판정합니다. 공동대표는 한 명만 맞아도 일치입니다. 계약 상대방·입점 신청자 확인에 씁니다. 대표자 이름은 응답에 싣지 않습니다. 이름이 달라도(answer=아니오) 판정이 정상으로 끝났으므로 과금됩니다. 사업자를 찾지 못했거나 대표자명이 비어 있으면 과금되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `bizno` | string | 필수 | 사업자등록번호 10자리(하이픈 허용) |
| `ceo_name` | string | 필수 | 확인할 대표자 이름. 띄어쓰기 차이는 무시합니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/biz_ceo_match \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"bizno":"<bizno>","ceo_name":"<ceo_name>"}'
```

나머지 도구의 입력은 `tools/list` 와 연동 가이드를 참고하세요.

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
