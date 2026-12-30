---
name: apick-req-pkg-phone-sale-check
description: "휴대폰 판매 고객확인 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_phone_sale_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. Use when the user asks for: 휴대폰 판매 고객확인 패키지 인증 요청, req pkg phone sale check. (APICK MCP: APICK Korean API: req pkg phone sale check)"
---

# APICK 휴대폰 판매 고객확인 패키지 인증 요청

휴대폰 판매 고객확인 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_phone_sale_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-req-pkg-phone-sale-check https://apick.app/mcp/req-pkg-phone-sale-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `req_pkg_phone_sale_check`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `req_pkg_phone_sale_check` — 휴대폰 판매 고객확인 패키지 인증 요청

## 입력과 호출 예시

### `req_pkg_phone_sale_check` — 휴대폰 판매 고객확인 패키지 인증 요청

휴대폰 판매 고객확인 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_phone_sale_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 간편인증이면 필수 | 본인 이름 |
| `birthDate` | string | 간편인증이면 필수 | 생년월일 8자리 (YYYYMMDD) |
| `phone` | string | 간편인증이면 필수 | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | string | 간편인증이면 필수 | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | string | 선택 | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `insuranceYears` | number | 선택 | 보험료 조회 연수(1~3). 기본 1 |
| `certificate_id` | string | 선택 | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | string | 선택 | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `se` | string | 선택 | 구분 코드. 기본 01. 실측에서 확정한다. |
| `fromYm` | string | 선택 | 조회시작년월 YYYYMM. 기본 올해 1월 |
| `toYm` | string | 선택 | 조회종료년월 YYYYMM. 기본 이번 달 |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `year` | string | 필수 | 귀속연도 4자리(최근 5년) |
| `use_purpose` | string | 선택 | 사용용도 코드 2자리(선택). 보내지 않으면 99(기타)로 신청합니다. |
| `submit_to` | string | 선택 | 제출처 코드 2자리(선택). 보내지 않으면 99(기타)로 신청합니다. |
| `delivery` | string | 선택 | 교부방법(선택·06 프린터·10 화면·04 팩스·12 전자문서지갑). 보내지 않으면 06 입니다. 문서는 응답으로 받습니다. |
| `amount_open_yn` | string | 선택 | 금액 공개 여부 Y/N(생략 시 N) |
| `income_source_open_yn` | string | 선택 | 소득발생처 공개 여부 Y/N(생략 시 Y) |
| `withholding_all_print_yn` | string | 선택 | 원천징수의무자 전체 표시 Y/N(생략 시 N) |
| `address_open_yn` | string | 선택 | 주소 공개 여부 Y/N(생략 시 N) |
| `resno_open_yn` | string | 선택 | 주민등록번호 공개 여부 Y/N(생략 시 N) |
| `quantity` | string | 선택 | 발급희망수량 1~5(생략 시 1) |
| `email` | string | 선택 | 이메일(미입력 시 회원정보) |
| `fax_no` | string | 선택 | 팩스번호(팩스 발송 시 필수) |
| `wallet_address` | string | 선택 | 전자문서지갑 주소(지갑 발급 시 필수) |
| `format` | string | 선택 | 응답 형식(pdf=PDF만·json=PDF를 JSON으로 파싱·both=둘 다, 기본 both) |
| `purposeCd` | string | 선택 | 발급 용도 코드. 기본 01(본인확인용) |
| `submitTarget` | string | 선택 | 제출할 기관명. 기본 공란 |
| `sido` | string | 필수 | 주민등록 주소지의 시도(예: 서울특별시). 전남광주통합특별시는 광주광역시·전라남도와 같은 값으로 받습니다. |
| `sigungu` | string | 필수 | 주민등록 주소지의 시군구(예: 구로구). sido와 실제 존재하는 조합이어야 합니다. |
| `includeAddressHistory` | string | 선택 | Y 이면 과거 주소 변동 이력을 포함한다. 기본 N |
| `includeHousehold` | string | 선택 | Y 이면 세대원 전체를 포함한다. 기본 Y |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_pkg_phone_sale_check \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>","year":"<year>","sido":"<sido>","sigungu":"<sigungu>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
