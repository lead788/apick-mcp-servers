---
name: apick-req-vehicle-register-doc
description: "자동차등록원부 조회를 접수합니다. 이용자 본인인증 없이 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. 접수 과금이 발생하므로 입력값을 사용자에게 확인한 뒤 호출하세요. 응답의 transactionId 를 저장하고 1~2분 뒤 get_vehicle_register_doc에 전달하세요. 같은 대상을 반복 접수하지 마세요. Use when the user asks for: 자동차등록원부 조회 접수, req vehicle register doc. (APICK MCP: APICK Korean API: req vehicle register doc)"
---

# APICK 자동차등록원부 조회 접수

자동차등록원부 조회를 접수합니다. 이용자 본인인증 없이 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. 접수 과금이 발생하므로 입력값을 사용자에게 확인한 뒤 호출하세요. 응답의 transactionId 를 저장하고 1~2분 뒤 get_vehicle_register_doc에 전달하세요. 같은 대상을 반복 접수하지 마세요.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-req-vehicle-register-doc https://apick.app/mcp/req-vehicle-register-doc \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `req_vehicle_register_doc`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다. 단, 입력 표에 조회 비용 공제가 적힌 경우는 그 기준을 따릅니다).

## 도구 목록

- `req_vehicle_register_doc` — 자동차등록원부 조회 접수

## 입력과 호출 예시

### `req_vehicle_register_doc` — 자동차등록원부 조회 접수

자동차등록원부 조회를 접수합니다. 이용자 본인인증 없이 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. 접수 과금이 발생하므로 입력값을 사용자에게 확인한 뒤 호출하세요. 응답의 transactionId 를 저장하고 1~2분 뒤 get_vehicle_register_doc에 전달하세요. 같은 대상을 반복 접수하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `carNumber` | string | 선택 | 자동차 등록번호(예: 12가3456). 차대번호만 보낼 때는 생략합니다. |
| `vin` | string | 선택 | 차대번호(17자리). 차량번호 대신 사용할 수 있습니다. |
| `ownerName` | string | 필수 | 차량 소유자명. 법인차는 법인명. |
| `source` | string | 선택 | 발급처. 생략하면 auto(기본, 권장)이며 직접 지정할 수도 있습니다. 발급처에 따라 단가가 다릅니다(80P 또는 100P). |
| `part` | string | 선택 | 발급 부분. gap=갑부(등본, 기본)·eul=을부(초본). 을부는 근저당이 설정된 차량에만 발급되며, 근저당이 없는 차량으로 확인되면 단독 접수는 조회 비용 20P를 뺀 나머지를 환급합니다. 부분마다 건당 단가로 따로 과금됩니다. |
| `format` | string | 선택 | 응답 형식. json(기본)·pdf·both. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_vehicle_register_doc \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"ownerName":"<ownerName>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
