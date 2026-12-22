---
name: apick-req-land-register
description: "토지(임야)대장 등본 발급을 접수합니다. 이용자 본인인증 없이 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. 접수 과금이 발생하므로 입력값을 사용자에게 확인한 뒤 호출하세요. 응답의 transactionId 를 저장하고 1~2분 뒤 get_land_register에 전달하세요. 같은 대상을 반복 접수하지 마세요. Use when the user asks for: 토지(임야)대장 등본 발급 접수, req land register. (APICK MCP: APICK Korean API: req land register)"
---

# APICK 토지(임야)대장 등본 발급 접수

토지(임야)대장 등본 발급을 접수합니다. 이용자 본인인증 없이 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. 접수 과금이 발생하므로 입력값을 사용자에게 확인한 뒤 호출하세요. 응답의 transactionId 를 저장하고 1~2분 뒤 get_land_register에 전달하세요. 같은 대상을 반복 접수하지 마세요.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-req-land-register https://apick.app/mcp/req-land-register \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `req_land_register`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `req_land_register` — 토지(임야)대장 등본 발급 접수

## 입력과 호출 예시

### `req_land_register` — 토지(임야)대장 등본 발급 접수

토지(임야)대장 등본 발급을 접수합니다. 이용자 본인인증 없이 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. 접수 과금이 발생하므로 입력값을 사용자에게 확인한 뒤 호출하세요. 응답의 transactionId 를 저장하고 1~2분 뒤 get_land_register에 전달하세요. 같은 대상을 반복 접수하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `address` | string | 필수 | 토지 소재지 주소. 예: 서울특별시 구로구 구로동 1-1 |
| `bungi` | string | 선택 | 지번(본번-부번). 생략하면 주소검색 결과의 지번을 쓴다. 예: 1-1 |
| `san` | string | 선택 | 대지 여부. '1' 이면 산(임야), 기본 0 |
| `ledger` | string | 선택 | 대장 구분. 토지 또는 임야. 기본 토지 |
| `zipcode` | string | 선택 | 우편번호 5자리. 생략 가능 |
| `admdstCd` | string | 선택 | 법정동코드. 주소검색 결과값이 있으면 넘긴다 |
| `lctnCd` | string | 선택 | 위치코드. 주소검색 결과값이 있으면 넘긴다 |
| `dngNm` | string | 선택 | 집합건물 동명. 예: 101동. 넣으면 대지권등록부가 포함된 PDF로 발급한다 |
| `hoNm` | string | 선택 | 집합건물 호명. 예: 1001호. 넣으면 대지권등록부가 포함된 PDF로 발급한다 |
| `cnbdNm` | string | 선택 | 같은 필지에 집합건물이 여럿일 때 고를 건물명 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_land_register \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"address":"<address>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
