---
name: apick-req-military-service-cert
description: "병적증명서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_military_service_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. Use when the user asks for: 병적증명서 발급 인증 요청, req military service cert. (APICK MCP: APICK Korean API: req military service cert)"
---

# APICK 병적증명서 발급 인증 요청

병적증명서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_military_service_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-req-military-service-cert https://apick.app/mcp/req-military-service-cert \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `req_military_service_cert`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `req_military_service_cert` — 병적증명서 발급 인증 요청

## 입력과 호출 예시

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

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
