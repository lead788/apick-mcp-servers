---
name: apick-req-gov-bundle
description: "민원서류 통합조회를 위한 본인 간편인증을 요청합니다. products 로 받을 항목을 고르면 고른 항목만 승인 한 번으로 실행하고, 고른 항목 단가의 합으로 과금합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_gov24_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. Use when the user asks for: 민원서류 통합조회 인증 요청, req gov bundle. (APICK MCP: APICK Korean API: req gov bundle)"
---

# APICK 민원서류 통합조회 인증 요청

민원서류 통합조회를 위한 본인 간편인증을 요청합니다. products 로 받을 항목을 고르면 고른 항목만 승인 한 번으로 실행하고, 고른 항목 단가의 합으로 과금합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_gov24_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-req-gov-bundle https://apick.app/mcp/req-gov-bundle \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `req_gov24_bundle`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `req_gov24_bundle` — 민원서류 통합조회 인증 요청

## 입력과 호출 예시

### `req_gov24_bundle` — 민원서류 통합조회 인증 요청

민원서류 통합조회를 위한 본인 간편인증을 요청합니다. products 로 받을 항목을 고르면 고른 항목만 승인 한 번으로 실행하고, 고른 항목 단가의 합으로 과금합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_gov24_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 간편인증이면 필수 | 본인 이름 |
| `birthDate` | string | 간편인증이면 필수 | 생년월일 8자리 (YYYYMMDD) |
| `phone` | string | 간편인증이면 필수 | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | string | 간편인증이면 필수 | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | string | 선택 | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `products` | array | 선택 | 받을 항목을 고릅니다. 상품 키 또는 한글 이름을 배열로 보내거나 쉼표로 구분합니다. 주지 않으면 전체를 받고 전체 단가로 과금하며, 주면 고른 항목만 인증·조회하고 고른 항목 단가의 합으로 과금합니다. 항목별 단가는 '받을 수 있는 항목' 목록에 표시됩니다. |
| `sido` | string | 선택 | 주민등록 주소지의 시도(예: 서울특별시). 전남광주통합특별시는 광주광역시·전라남도와 같은 값으로 받습니다. ('gov24_resident_registration'를 고를 때 필요) |
| `sigungu` | string | 선택 | 주민등록 주소지의 시군구(예: 구로구). sido와 실제 존재하는 조합이어야 합니다. ('gov24_resident_registration'를 고를 때 필요) |
| `docNo` | string | 선택 | 확인서 문서번호(예: HRD-0000-0000) ('gov24_confirm_verify'를 고를 때 필요) |
| `customerNo` | string | 선택 | 한전 고객번호 10자리 ('gov24_power_bill'를 고를 때 필요) |
| `carNumber` | string | 선택 | 자동차 등록번호. 예: 12가1234 ('gov24_vehicle_register_doc'를 고를 때 필요) |
| `ownerName` | string | 선택 | 차량 소유자명. 법인차는 법인명(예: 주식회사 에이픽)을 씁니다. (주)·주식회사·띄어쓰기 표기가 달라도 자동으로 변형해 대조합니다. 소유자 주민(법인)등록번호는 입력하지 않습니다. ('gov24_vehicle_register_doc'를 고를 때 필요) |
| `licenseNo` | string | 선택 | 운전면허번호 12자리. 예: 111465276810 ('gov24_driver_career_cert'를 고를 때 필요) |
| `address` | string | 선택 | 납세자 주소(기본주소). 예: 서울특별시 구로구 디지털로 1 ('gov24_local_tax_clearance_cert'를 고를 때 필요) |
| `certificate_id` | string | 선택 | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | string | 선택 | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `purposeCd` | string | 선택 | 발급 용도 코드. 기본 01(본인확인용) |
| `submitTarget` | string | 선택 | 제출할 기관명. 기본 공란 |
| `includeAddressHistory` | string | 선택 | Y 이면 과거 주소 변동 이력을 포함한다. 기본 N |
| `includeHousehold` | string | 선택 | Y 이면 세대원 전체를 포함한다. 기본 Y |
| `includePersonalHistory` | string | 선택 | Y 이면 개인 인적사항 변동 이력을 포함한다. 기본 N |
| `billYm` | string | 선택 | 청구년월 YYYYMM. 기본 이번 달 |
| `bungi` | string | 선택 | 본거지의 지번(본번-부번). address 를 넣지 않을 때 대신 씁니다. 예: 123-4 |
| `serviceStatus` | string | 선택 | 복무 상태. '복무 마침' 또는 '복무 안마침'(최근 1개월 이내 전역자 포함) 중 하나입니다. 생략하면 복무 안마침(미필)으로 발급합니다. 군필자는 '복무 마침'을 넣습니다. |
| `language` | string | 선택 | 언어구분. 국문(한글)만 지원합니다. 영문은 사람이 직접 승인해야 해서 즉시 발급되지 않으므로 영문을 넣으면 접수 전에 거절합니다. |
| `part` | string | 선택 | 발급 부분. gap=갑부(등본, 기본)·eul=을부(초본). 을부는 근저당이 설정된 차량에만 발급됩니다. 부분마다 건당 단가로 따로 과금됩니다. |
| `format` | string | 선택 | 응답 형식. json=등록원부를 파싱한 차량정보(기본)·pdf=원본 PDF(base64)·both=둘 다 |
| `privacy` | string | 선택 | 소유자 주민등록번호 공개 여부. 공개·비공개·비공개(주민번호)·비공개(사용본거지). 기본 비공개(주민번호) |
| `scope` | string | 선택 | 자동차 등록내역 표시. 전체 내역 또는 최종 내역. 기본 전체 내역 |
| `admdstCd` | string | 선택 | 사용본거지 법정동코드. 생략 가능 |
| `reason` | string | 선택 | 발급 사유. 신청서의 '용도' 칸에 들어간다. 생략하면 '기타' |
| `zipcode` | string | 선택 | 우편번호 5자리. 생략 가능 |
| `addressDetail` | string | 선택 | 상세주소. 예: 101동 1001호 |
| `purpose` | string | 선택 | 용도. 대금수령·해외이주·부동산신탁동기·기타 중 하나. 기본 기타 |
| `rrnoDisplay` | string | 선택 | 주민등록번호 표기. 전체표기 또는 일부표기. 기본 일부표기 |
| `payer` | string | 선택 | 납세자명. 생략하면 신청인 성명 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_gov24_bundle \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
