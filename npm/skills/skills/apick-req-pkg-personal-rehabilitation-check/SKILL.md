---
name: apick-req-pkg-personal-rehabilitation-check
description: "개인회생·파산 신청 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_personal_rehabilitation_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. Use when the user asks for: 개인회생·파산 신청 패키지 인증 요청, req pkg personal rehabilitation check. (APICK MCP: APICK Korean API: req pkg personal rehabilitation check)"
---

# APICK 개인회생·파산 신청 패키지 인증 요청

개인회생·파산 신청 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_personal_rehabilitation_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-req-pkg-personal-rehabilitation-check https://apick.app/mcp/req-pkg-personal-rehabilitation-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `req_pkg_personal_rehabilitation_check`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다. 단, 입력 표에 조회 비용 공제가 적힌 경우는 그 기준을 따릅니다).

## 도구 목록

- `req_pkg_personal_rehabilitation_check` — 개인회생·파산 신청 패키지 인증 요청

## 입력과 호출 예시

### `req_pkg_personal_rehabilitation_check` — 개인회생·파산 신청 패키지 인증 요청

개인회생·파산 신청 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_personal_rehabilitation_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 간편인증이면 필수 | 본인 이름 |
| `birthDate` | string | 간편인증이면 필수 | 생년월일 8자리 (YYYYMMDD) |
| `phone` | string | 간편인증이면 필수 | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | string | 간편인증이면 필수 | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | string | 선택 | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | string | 선택 | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | string | 선택 | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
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
| `business_no` | string | 필수 | 사업자등록번호 10자리 |
| `cert_type` | string | 선택 | 증명 종류(선택·B0006 납세증명서·B0010 해외이주용). 보내지 않으면 B0006 입니다. 해외이주용은 submit_to 를 06 으로 보냅니다. |
| `start_month` | string | 선택 | 수납기간 시작월 2자리(01~12, 생략 시 01) |
| `end_month` | string | 선택 | 수납기간 종료월 2자리(01~12, 생략 시 12) |
| `itrf_cd` | string | 선택 | 세목 코드 2자리(선택·10 종합소득세·41 부가가치세·99 기타). 보내지 않으면 99 입니다. |
| `issuance` | string | 선택 | 발급유형(1 한글·2 영문, 생략 시 1) |
| `address` | string | 필수 | 납세자 주소(기본주소). 예: 서울특별시 구로구 디지털로 1 |
| `zipcode` | string | 선택 | 우편번호 5자리. 생략 가능 |
| `addressDetail` | string | 선택 | 상세주소. 예: 101동 1001호 |
| `purpose` | string | 선택 | 용도. 대금수령·해외이주·부동산신탁동기·기타 중 하나. 기본 기타 |
| `rrnoDisplay` | string | 선택 | 주민등록번호 표기. 전체표기 또는 일부표기. 기본 일부표기 |
| `payer` | string | 선택 | 납세자명. 생략하면 신청인 성명 |
| `years` | number | 선택 | 납부내역 조회 연수(1~10). 기본 1 |
| `pdf` | boolean | 선택 | true 이면 증명서 PDF를 함께 발급합니다. 기본 false(조회만) |
| `purposeCd` | string | 선택 | 발급 용도 코드. 기본 01(본인확인용) |
| `submitTarget` | string | 선택 | 제출할 기관명. 기본 공란 |
| `sido` | string | 필수 | 주민등록 주소지의 시도(예: 서울특별시). 전남광주통합특별시는 광주광역시·전라남도와 같은 값으로 받습니다. |
| `sigungu` | string | 필수 | 주민등록 주소지의 시군구(예: 구로구). sido와 실제 존재하는 조합이어야 합니다. |
| `includeAddressHistory` | string | 선택 | Y 이면 과거 주소 변동 이력을 포함한다. 기본 N |
| `includeHousehold` | string | 선택 | Y 이면 세대원 전체를 포함한다. 기본 Y |
| `includePersonalHistory` | string | 선택 | Y 이면 개인 인적사항 변동 이력을 포함한다. 기본 N |
| `incomeYears` | number | 선택 | 조회 연수(1~5). 기본 1 |
| `carNumber` | string | 선택 | 자동차 등록번호(예: 12가3456). 차대번호만 보낼 때는 생략합니다. |
| `vin` | string | 선택 | 차대번호(17자리). 차량번호 대신 사용할 수 있습니다. |
| `ownerName` | string | 필수 | 차량 소유자명. 법인차는 법인명. |
| `source` | string | 선택 | 발급처. 생략하면 auto(기본, 권장)이며 직접 지정할 수도 있습니다. 발급처에 따라 단가가 다릅니다(80P 또는 100P). |
| `part` | string | 선택 | 발급 부분. gap=갑부(등본, 기본)·eul=을부(초본). 을부는 근저당이 설정된 차량에만 발급되며, 근저당이 없는 차량으로 확인되면 단독 접수는 조회 비용 20P를 뺀 나머지를 환급합니다. 부분마다 건당 단가로 따로 과금됩니다. |
| `rrn` | string | 필수 | 발급받는 본인의 주민등록번호 13자리 또는 뒤 7자리. 로그인에 필요합니다. |
| `add_info` | string | 필수 | 추가정보확인 대상. 부·모·배우자·자녀·등록기준지 중 하나(또는 01~05) |
| `add_name` | string | 선택 | 추가정보확인 대상의 성명. add_info 가 등록기준지가 아닐 때 필수입니다. |
| `add_cntr` | string | 선택 | 등록기준지 주소. add_info 가 등록기준지일 때 필수입니다. |
| `issue_reason` | string | 선택 | 신청 사유. 개인 신분 또는 가족관계 확인(11, 기본)·국내 기관 제출(12)·연말정산(13)·해외 제출(14)·본인 확인 등 기타(15) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_pkg_personal_rehabilitation_check \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>","year":"<year>","business_no":"<business_no>","address":"<address>","sido":"<sido>","sigungu":"<sigungu>","ownerName":"<ownerName>","rrn":"<rrn>","add_info":"<add_info>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
