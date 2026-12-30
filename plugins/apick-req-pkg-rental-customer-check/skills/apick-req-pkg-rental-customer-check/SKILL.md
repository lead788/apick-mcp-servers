---
name: apick-req-pkg-rental-customer-check
description: "렌탈 고객 확인 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_rental_customer_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. Use when the user asks for: 렌탈 고객 확인 패키지 인증 요청, req pkg rental customer check. (APICK MCP: APICK Korean API: req pkg rental customer check)"
---

# APICK 렌탈 고객 확인 패키지 인증 요청

렌탈 고객 확인 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_rental_customer_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-req-pkg-rental-customer-check https://apick.app/mcp/req-pkg-rental-customer-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `req_pkg_rental_customer_check`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `req_pkg_rental_customer_check` — 렌탈 고객 확인 패키지 인증 요청

## 입력과 호출 예시

### `req_pkg_rental_customer_check` — 렌탈 고객 확인 패키지 인증 요청

렌탈 고객 확인 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_rental_customer_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 간편인증이면 필수 | 본인 이름 |
| `birthDate` | string | 간편인증이면 필수 | 생년월일 8자리 (YYYYMMDD) |
| `phone` | string | 간편인증이면 필수 | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | string | 간편인증이면 필수 | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | string | 선택 | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `insuranceYears` | number | 선택 | 보험료 조회 연수(1~3). 기본 1 |
| `business_no` | string | 선택 | 사업장 납부확인서의 PDF 비밀번호로 쓸 사업자등록번호(숫자 10자리) |
| `year` | string | 선택 | 조회 연도 4자리. 없으면 올해 |
| `yearFrom` | string | 선택 | 조회 시작 연도 4자리 |
| `yearTo` | string | 선택 | 조회 종료 연도 4자리 |
| `monthFrom` | string | 선택 | 조회 시작 월 1~12. 없으면 1 |
| `monthTo` | string | 선택 | 조회 종료 월 1~12. 없으면 12 |
| `purpose` | string | 선택 | 발급 용도. payment(납부확인용, 기본)·year_end(연말정산용)·school(학교제출용)·income_tax(종합소득세신고용) |
| `language` | string | 선택 | 국문(ko, 기본) 또는 영문(en) |
| `insurance` | string | 선택 | all(건강·장기요양, 기본)·health(건강만)·longterm(장기요양만) |
| `workplace` | string | 선택 | 발급할 사업장. 사업장명·사업장관리번호·1부터 시작하는 순번. 없으면 첫 번째 |
| `format` | string | 선택 | pdf(기본) 또는 both. both 는 문서와 조회 요약을 함께 준다 |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | string | 선택 | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | string | 선택 | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `se` | string | 선택 | 구분 코드. 기본 01. 실측에서 확정한다. |
| `fromYm` | string | 선택 | 조회시작년월 YYYYMM. 기본 올해 1월 |
| `toYm` | string | 선택 | 조회종료년월 YYYYMM. 기본 이번 달 |
| `purposeCd` | string | 선택 | 발급 용도 코드. 기본 01(본인확인용) |
| `submitTarget` | string | 선택 | 제출할 기관명. 기본 공란 |
| `sido` | string | 필수 | 주민등록 주소지의 시도(예: 서울특별시). 전남광주통합특별시는 광주광역시·전라남도와 같은 값으로 받습니다. |
| `sigungu` | string | 필수 | 주민등록 주소지의 시군구(예: 구로구). sido와 실제 존재하는 조합이어야 합니다. |
| `includeAddressHistory` | string | 선택 | Y 이면 과거 주소 변동 이력을 포함한다. 기본 N |
| `includeHousehold` | string | 선택 | Y 이면 세대원 전체를 포함한다. 기본 Y |
| `incomeYears` | number | 선택 | 조회 연수(1~5). 기본 1 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_pkg_rental_customer_check \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>","sido":"<sido>","sigungu":"<sigungu>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
