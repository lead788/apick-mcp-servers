---
name: apick-req-building-register
description: "건축물대장 등본 발급을 접수합니다. 건물 소유자·면적·용도·사용승인일과 위반건축물 표기 여부를 등본 원문으로 확인할 때 씁니다. 이용자 본인인증 없이 발급 대상 주소로만 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. 접수 과금이 발생하므로 주소와 대장 구분을 사용자에게 확인한 뒤 호출하세요. 응답의 transactionId 를 저장하고, 문서가 준비되는 1~2분 뒤 get_building_register에 전달하세요. 같은 건물을 반복 접수하지 마세요. Use when the user asks for: 건축물대장 등본 발급 접수, req building register. (APICK MCP: APICK Korean API: req building register)"
---

# APICK 건축물대장 등본 발급 접수

건축물대장 등본 발급을 접수합니다. 건물 소유자·면적·용도·사용승인일과 위반건축물 표기 여부를 등본 원문으로 확인할 때 씁니다. 이용자 본인인증 없이 발급 대상 주소로만 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. 접수 과금이 발생하므로 주소와 대장 구분을 사용자에게 확인한 뒤 호출하세요. 응답의 transactionId 를 저장하고, 문서가 준비되는 1~2분 뒤 get_building_register에 전달하세요. 같은 건물을 반복 접수하지 마세요.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-req-building-register https://apick.app/mcp/req-building-register \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `req_building_register`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `req_building_register` — 건축물대장 등본 발급 접수

## 입력과 호출 예시

### `req_building_register` — 건축물대장 등본 발급 접수

건축물대장 등본 발급을 접수합니다. 건물 소유자·면적·용도·사용승인일과 위반건축물 표기 여부를 등본 원문으로 확인할 때 씁니다. 이용자 본인인증 없이 발급 대상 주소로만 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. 접수 과금이 발생하므로 주소와 대장 구분을 사용자에게 확인한 뒤 호출하세요. 응답의 transactionId 를 저장하고, 문서가 준비되는 1~2분 뒤 get_building_register에 전달하세요. 같은 건물을 반복 접수하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `address` | string | 필수 | 건물 소재지. 시도·시군구를 뺀 도로명과 건물번호(본번). 예: 세종대로 110 |
| `ledgerSe` | string | 필수 | 대장 구분. 일반(단독주택·다가구) 또는 집합(아파트·연립·다세대·오피스텔) |
| `kind` | string | 선택 | 대장 종류(대장 구분이 일반일 때). 총괄·일반·다가구 |
| `part` | string | 선택 | 대장 종류(대장 구분이 집합일 때). 총괄·표제부·전유부·임대형기숙사 |
| `addrSe` | string | 선택 | 주소 구분. 01 도로명(기본), 02 지번 |
| `ground` | string | 선택 | 건축물 구분 (생략 시 지상) |
| `bubun` | string | 선택 | 부번 (숫자만, 없으면 0 또는 생략) |
| `dngNm` | string | 선택 | 동명 (집합 건물 전유부 발급 시). 예: 101동 |
| `hoNm` | string | 선택 | 호명 (집합 건물 전유부 발급 시). 예: 1001호 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_building_register \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"address":"<address>","ledgerSe":"<ledgerSe>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
