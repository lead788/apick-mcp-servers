---
name: apick-civil-documents
description: "본인 인증 후 주민등록표 등본·초본, 병적증명서, 출입국 사실증명, 여권 발급 상태, 주정차 과태료 대상, 자격·확인서 진위, 전기·상수도 요금 등 민원서류를 발급·조회합니다. Use when the user asks for: 주민등록등본, 주민등록초본, 병적증명서, 출입국사실증명, 민원서류. (APICK MCP: Korean resident registration copies and other civil documents issued after user approval)"
---

# APICK Civil Documents

본인 인증 후 주민등록표 등본·초본, 병적증명서, 출입국 사실증명, 여권 발급 상태, 주정차 과태료 대상, 자격·확인서 진위, 전기·상수도 요금 등 민원서류를 발급·조회합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-civil-documents https://apick.app/mcp/civil-documents \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `req_resident_registration`, `get_resident_registration`, `req_resident_registration_cho`, `get_resident_registration_cho`, `req_military_service_cert`, `get_military_service_cert` 외 18개.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `req_resident_registration` — 주민등록표등본 발급 인증 요청
- `get_resident_registration` — 주민등록표등본 발급 결과
- `req_resident_registration_cho` — 주민등록표초본 발급 인증 요청
- `get_resident_registration_cho` — 주민등록표초본 발급 결과
- `req_military_service_cert` — 병적증명서 발급 인증 요청
- `get_military_service_cert` — 병적증명서 발급 결과
- `req_immigration_fact_cert` — 출입국에 관한 사실증명 발급 인증 요청
- `get_immigration_fact_cert` — 출입국에 관한 사실증명 발급 결과
- `req_passport_status` — 여권 발급 상태 조회 인증 요청
- `get_passport_status` — 여권 발급 상태 조회 결과
- `req_passport_history` — 여권 발급 이력 조회 인증 요청
- `get_passport_history` — 여권 발급 이력 조회 결과
- `req_parking_fine_target` — 주정차 과태료 납부 대상 확인 인증 요청
- `get_parking_fine_target` — 주정차 과태료 납부 대상 확인 결과
- `req_tech_cert_verify` — 국가기술자격증 진위확인 인증 요청
- `get_tech_cert_verify` — 국가기술자격증 진위확인 결과
- `req_confirm_verify` — 자격 확인서 진위확인 인증 요청
- `get_confirm_verify` — 자격 확인서 진위확인 결과
- `req_power_bill` — 전기요금 납부내역 조회 인증 요청
- `get_power_bill` — 전기요금 납부내역 조회 결과
- `req_gwangju_water_bill` — 광주 상수도요금 전자고지 신청 결과 조회 인증 요청
- `get_gwangju_water_bill` — 광주 상수도요금 전자고지 신청 결과 조회 결과
- `req_gov24_bundle` — 민원서류 통합조회 인증 요청
- `get_gov24_bundle` — 민원서류 통합조회 결과

## 입력과 호출 예시

### `req_resident_registration` — 주민등록표등본 발급 인증 요청

주민등록표등본 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_resident_registration에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 간편인증이면 필수 | 본인 이름 |
| `birthDate` | string | 간편인증이면 필수 | 생년월일 8자리 (YYYYMMDD) |
| `phone` | string | 간편인증이면 필수 | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | string | 간편인증이면 필수 | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | string | 선택 | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `certificate_id` | string | 선택 | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | string | 선택 | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `purposeCd` | string | 선택 | 발급 용도 코드. 기본 01(본인확인용) |
| `submitTarget` | string | 선택 | 제출할 기관명. 기본 공란 |
| `sido` | string | 필수 | 주민등록 주소지의 시도(예: 서울특별시). 전남광주통합특별시는 광주광역시·전라남도와 같은 값으로 받습니다. |
| `sigungu` | string | 필수 | 주민등록 주소지의 시군구(예: 구로구). sido와 실제 존재하는 조합이어야 합니다. |
| `includeAddressHistory` | string | 선택 | Y 이면 과거 주소 변동 이력을 포함한다. 기본 N |
| `includeHousehold` | string | 선택 | Y 이면 세대원 전체를 포함한다. 기본 Y |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_resident_registration \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>","sido":"<sido>","sigungu":"<sigungu>"}'
```

### `get_resident_registration` — 주민등록표등본 발급 결과

req_resident_registration의 transactionId로 승인 상태와 주민등록표등본 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회만 전달하고 바로 삭제해 재다운로드할 수 없으므로 받은 결과를 바로 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. 결과를 받은 뒤 다시 조회하면 RESULT_EXPIRED가 반환되며 새로 접수해야 합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 동일 상품의 req_resident_registration 응답에서 받은 transactionId (소문자 16진수 32자리) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_resident_registration \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"transactionId":"<transactionId>"}'
```

### `req_resident_registration_cho` — 주민등록표초본 발급 인증 요청

주민등록표초본 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_resident_registration_cho에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 간편인증이면 필수 | 본인 이름 |
| `birthDate` | string | 간편인증이면 필수 | 생년월일 8자리 (YYYYMMDD) |
| `phone` | string | 간편인증이면 필수 | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | string | 간편인증이면 필수 | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | string | 선택 | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `certificate_id` | string | 선택 | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | string | 선택 | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `purposeCd` | string | 선택 | 발급 용도 코드. 기본 01(본인확인용) |
| `submitTarget` | string | 선택 | 제출할 기관명. 기본 공란 |
| `sido` | string | 필수 | 주민등록 주소지의 시도(예: 서울특별시). 전남광주통합특별시는 광주광역시·전라남도와 같은 값으로 받습니다. |
| `sigungu` | string | 필수 | 주민등록 주소지의 시군구(예: 구로구). sido와 실제 존재하는 조합이어야 합니다. |
| `includeAddressHistory` | string | 선택 | Y 이면 과거 주소 변동 이력을 포함한다. 기본 N |
| `includePersonalHistory` | string | 선택 | Y 이면 개인 인적사항 변동 이력을 포함한다. 기본 N |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_resident_registration_cho \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>","sido":"<sido>","sigungu":"<sigungu>"}'
```

### `get_resident_registration_cho` — 주민등록표초본 발급 결과

req_resident_registration_cho의 transactionId로 승인 상태와 주민등록표초본 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회만 전달하고 바로 삭제해 재다운로드할 수 없으므로 받은 결과를 바로 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. 결과를 받은 뒤 다시 조회하면 RESULT_EXPIRED가 반환되며 새로 접수해야 합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 동일 상품의 req_resident_registration_cho 응답에서 받은 transactionId (소문자 16진수 32자리) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_resident_registration_cho \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"transactionId":"<transactionId>"}'
```

### `req_military_service_cert` — 병적증명서 발급 인증 요청

병적증명서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_military_service_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 간편인증이면 필수 | 본인 이름 |
| `birthDate` | string | 간편인증이면 필수 | 생년월일 8자리 (YYYYMMDD) |
| `phone` | string | 간편인증이면 필수 | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | string | 간편인증이면 필수 | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | string | 선택 | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `certificate_id` | string | 선택 | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | string | 선택 | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `sido` | string | 필수 | 본거지(주민등록상 주소)의 시도. 예: 서울특별시 |
| `sigungu` | string | 필수 | 본거지(주민등록상 주소)의 시군구. 시도까지 함께 보내야 법정동 코드를 찾습니다. 예: 구로구 |
| `address` | string | 선택 | 본거지의 도로명주소. 시도·시군구를 뺀 도로명과 건물번호를 넣습니다. 예: 경인로 123. 넣으면 신청서의 번지·상세주소를 주소검색 결과로 채웁니다. |
| `bungi` | string | 선택 | 본거지의 지번(본번-부번). address 를 넣지 않을 때 대신 씁니다. 예: 123-4 |
| `serviceStatus` | string | 선택 | 복무 상태. '복무 마침' 또는 '복무 안마침'(최근 1개월 이내 전역자 포함) 중 하나입니다. 생략하면 복무 안마침(미필)으로 발급합니다. 군필자는 '복무 마침'을 넣습니다. |
| `language` | string | 선택 | 언어구분. 국문(한글)만 지원합니다. 영문은 사람이 직접 승인해야 해서 즉시 발급되지 않으므로 영문을 넣으면 접수 전에 거절합니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_military_service_cert \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>","sido":"<sido>","sigungu":"<sigungu>"}'
```

### `get_military_service_cert` — 병적증명서 발급 결과

req_military_service_cert의 transactionId로 승인 상태와 병적증명서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회만 전달하고 바로 삭제해 재다운로드할 수 없으므로 받은 결과를 바로 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. 결과를 받은 뒤 다시 조회하면 RESULT_EXPIRED가 반환되며 새로 접수해야 합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 동일 상품의 req_military_service_cert 응답에서 받은 transactionId (소문자 16진수 32자리) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_military_service_cert \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"transactionId":"<transactionId>"}'
```

### `req_immigration_fact_cert` — 출입국에 관한 사실증명 발급 인증 요청

출입국에 관한 사실증명 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_immigration_fact_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 간편인증이면 필수 | 본인 이름 |
| `birthDate` | string | 간편인증이면 필수 | 생년월일 8자리 (YYYYMMDD) |
| `phone` | string | 간편인증이면 필수 | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | string | 간편인증이면 필수 | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | string | 선택 | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `certificate_id` | string | 선택 | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | string | 선택 | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `period_start` | string | 필수 | 기록 대조 시작일. YYYYMMDD 또는 YYYY-MM-DD. 예: 2020-10-10 |
| `period_end` | string | 필수 | 기록 대조 종료일. YYYYMMDD 또는 YYYY-MM-DD. 예: 2023-01-01 |
| `english_name` | string | 선택 | 영문명 병기 여부 Y/N. 기본 N |
| `show_rrno_back` | string | 선택 | 주민등록번호 뒷자리 표시 여부 Y/N. 기본 Y |
| `sailor_record` | string | 선택 | 선원기록 포함 여부 Y/N. 기본 N |
| `north_korea_visit` | string | 선택 | 남북왕래 기록 포함 여부 Y/N. 기본 N |
| `immigration_record` | string | 선택 | 출입국 기록 포함 여부 Y/N. 기본 Y |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_immigration_fact_cert \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>","period_start":"<period_start>","period_end":"<period_end>"}'
```

### `get_immigration_fact_cert` — 출입국에 관한 사실증명 발급 결과

req_immigration_fact_cert의 transactionId로 승인 상태와 출입국에 관한 사실증명 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회만 전달하고 바로 삭제해 재다운로드할 수 없으므로 받은 결과를 바로 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. 결과를 받은 뒤 다시 조회하면 RESULT_EXPIRED가 반환되며 새로 접수해야 합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 동일 상품의 req_immigration_fact_cert 응답에서 받은 transactionId (소문자 16진수 32자리) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_immigration_fact_cert \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"transactionId":"<transactionId>"}'
```

나머지 도구의 입력은 `tools/list` 와 연동 가이드를 참고하세요.

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
