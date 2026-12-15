---
name: apick-building-use-check
description: "건축물대장의 주용도로 주거용(단독·공동주택)인지, 근린생활시설(근생)·오피스텔인지 판정합니다. 전세 계약·대출 심사 전에 '근생빌라'를 가려낼 때 씁니다. 동·호를 주면 그 호실의 전유 용도로, 주지 않으면 건물(동)별 주용도로 판정합니다. 주거용이 아니어도(근생·오피스텔) 조회가 정상으로 끝났으므로 과금됩니다. 대장을 찾지 못했거나 용도가 비어 있으면 과금되지 않습니다. 한 필지에 주거동과 상가동이 함께 있는데 동을 지정하지 않으면 판정하지 않고(과금 없음) 지정할 수 있는 동 이름을 알려 줍니다. 보일러실·기계실 같은 부속건축물은 판정에서 뺍니다. Use when the user asks for: 건물 용도 확인(주거용·근생 여부), building use check. (APICK MCP: Check from the Korean building register whether a building or unit is residential...)"
---

# APICK 건물 용도 확인(주거용·근생 여부)

건축물대장의 주용도로 주거용(단독·공동주택)인지, 근린생활시설(근생)·오피스텔인지 판정합니다. 전세 계약·대출 심사 전에 '근생빌라'를 가려낼 때 씁니다. 동·호를 주면 그 호실의 전유 용도로, 주지 않으면 건물(동)별 주용도로 판정합니다. 주거용이 아니어도(근생·오피스텔) 조회가 정상으로 끝났으므로 과금됩니다. 대장을 찾지 못했거나 용도가 비어 있으면 과금되지 않습니다. 한 필지에 주거동과 상가동이 함께 있는데 동을 지정하지 않으면 판정하지 않고(과금 없음) 지정할 수 있는 동 이름을 알려 줍니다. 보일러실·기계실 같은 부속건축물은 판정에서 뺍니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-building-use-check https://apick.app/mcp/building-use-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `building_use_check`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `building_use_check` — 건물 용도 확인(주거용·근생 여부)

## 입력과 호출 예시

### `building_use_check` — 건물 용도 확인(주거용·근생 여부)

Check from the Korean building register whether a building or unit is residential (house/apartment) or a neighborhood facility/officetel. 건축물대장의 주용도로 주거용(단독·공동주택)인지, 근린생활시설(근생)·오피스텔인지 판정합니다. 전세 계약·대출 심사 전에 '근생빌라'를 가려낼 때 씁니다. 동·호를 주면 그 호실의 전유 용도로, 주지 않으면 건물(동)별 주용도로 판정합니다. 주거용이 아니어도(근생·오피스텔) 조회가 정상으로 끝났으므로 과금됩니다. 대장을 찾지 못했거나 용도가 비어 있으면 과금되지 않습니다. 한 필지에 주거동과 상가동이 함께 있는데 동을 지정하지 않으면 판정하지 않고(과금 없음) 지정할 수 있는 동 이름을 알려 줍니다. 보일러실·기계실 같은 부속건축물은 판정에서 뺍니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `pnu` | string | 선택 | 필지고유번호 19자리. 없으면 시군구·법정동·본번으로 보냅니다. |
| `sigunguCd` | string | 선택 | 시군구 코드 5자리(PNU 대신 쓸 때) |
| `bjdongCd` | string | 선택 | 법정동 코드 5자리(PNU 대신 쓸 때) |
| `bun` | string | 선택 | 본번(PNU 대신 쓸 때) |
| `ji` | string | 선택 | 부번. 없으면 0 |
| `dongNm` | string | 선택 | 동 이름. 예: 101동. 주거동·상가동이 함께 있는 단지는 동을 지정해야 판정합니다. 호실 판정 때도 씁니다. |
| `hoNm` | string | 선택 | 호 이름. 예: 301호. 주면 그 호실의 전유 용도로 판정합니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/building_use_check \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
