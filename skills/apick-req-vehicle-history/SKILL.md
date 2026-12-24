---
name: apick-req-vehicle-history
description: "차량 통합이력조회를 위한 본인 간편인증을 요청합니다. products 로 받을 항목을 고르면 고른 항목만 승인 한 번으로 실행하고, 고른 항목 단가의 합으로 과금합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_vehicle_history에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. Use when the user asks for: 차량 통합이력조회 인증 요청, req vehicle history. (APICK MCP: APICK Korean API: req vehicle history)"
---

# APICK 차량 통합이력조회 인증 요청

차량 통합이력조회를 위한 본인 간편인증을 요청합니다. products 로 받을 항목을 고르면 고른 항목만 승인 한 번으로 실행하고, 고른 항목 단가의 합으로 과금합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_vehicle_history에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-req-vehicle-history https://apick.app/mcp/req-vehicle-history \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `req_vehicle_history`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `req_vehicle_history` — 차량 통합이력조회 인증 요청

## 입력과 호출 예시

### `req_vehicle_history` — 차량 통합이력조회 인증 요청

차량 통합이력조회를 위한 본인 간편인증을 요청합니다. products 로 받을 항목을 고르면 고른 항목만 승인 한 번으로 실행하고, 고른 항목 단가의 합으로 과금합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_vehicle_history에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 본인 이름 |
| `birthDate` | string | 필수 | 생년월일 8자리 (YYYYMMDD) |
| `phone` | string | 필수 | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | string | 필수 | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | string | 선택 | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `products` | array | 선택 | 받을 항목을 고릅니다. 상품 키 또는 한글 이름을 배열로 보내거나 쉼표로 구분합니다. 주지 않으면 전체를 받고 전체 단가로 과금하며, 주면 고른 항목만 인증·조회하고 고른 항목 단가의 합으로 과금합니다. 항목별 단가는 '받을 수 있는 항목' 목록에 표시됩니다. |
| `carNumber` | string | 선택 | 자동차등록번호 ('차량 통합이력조회'를 고를 때 필요) |
| `rrn` | string | 선택 | 조회자 본인의 주민등록번호 뒤 7자리 또는 전체 13자리. 타인차량을 조회할 때도 조회자 본인의 값을 입력합니다. ('차량 통합이력조회'를 고를 때 필요) |
| `ownerName` | string | 선택 | 차량 소유자명. 법인차는 법인명(예: 주식회사 에이픽)을 씁니다. (주)·주식회사·띄어쓰기 표기가 달라도 자동으로 변형해 대조합니다. 소유자 주민(법인)등록번호는 입력하지 않습니다. ('gov24_vehicle_register_doc'를 고를 때 필요) |
| `part` | string | 선택 | 발급 부분. gap=갑부(등본, 기본)·eul=을부(초본). 을부는 근저당이 설정된 차량에만 발급됩니다. 부분마다 건당 단가로 따로 과금됩니다. |
| `format` | string | 선택 | 응답 형식. json=등록원부를 파싱한 차량정보(기본)·pdf=원본 PDF(base64)·both=둘 다 |
| `privacy` | string | 선택 | 소유자 주민등록번호 공개 여부. 공개·비공개·비공개(주민번호)·비공개(사용본거지). 기본 비공개(주민번호) |
| `scope` | string | 선택 | 자동차 등록내역 표시. 전체 내역 또는 최종 내역. 기본 전체 내역 |
| `admdstCd` | string | 선택 | 사용본거지 법정동코드. 생략 가능 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_vehicle_history \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
