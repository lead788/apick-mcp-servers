---
name: apick-building-profile-autofill
description: "Auto-fill Korean building listing fields (floors, households, parking, elevators, structure, approval date) from the building register in one call. PNU 하나로 건축물대장 표제부와 기본개요를 조회해 매물 등록에 필요한 층수·세대·가구수·주차·승강기·구조·사용승인일을 한 묶음으로 채워 줍니다. 부속건축물은 빼고 동별로 정리합니다. 표제부 또는 기본개요 중 하나라도 읽히면 과금되고, 둘 다 읽히지 않으면 과금되지 않습니다. 기본개요 조회를 두 번 부르지 않습니다. 표제부와 기본개요를 각각 한 번씩만 조회합니다. 동이 여럿이면 전체 동을 detail.buildings 에 담아 돌려줍니다. Use when the user asks for: 매물 정보 자동완성, building profile autofill. (APICK MCP: APICK Korean API: building profile autofill)"
---

# APICK 매물 정보 자동완성

Auto-fill Korean building listing fields (floors, households, parking, elevators, structure, approval date) from the building register in one call. PNU 하나로 건축물대장 표제부와 기본개요를 조회해 매물 등록에 필요한 층수·세대·가구수·주차·승강기·구조·사용승인일을 한 묶음으로 채워 줍니다. 부속건축물은 빼고 동별로 정리합니다. 표제부 또는 기본개요 중 하나라도 읽히면 과금되고, 둘 다 읽히지 않으면 과금되지 않습니다. 기본개요 조회를 두 번 부르지 않습니다. 표제부와 기본개요를 각각 한 번씩만 조회합니다. 동이 여럿이면 전체 동을 detail.buildings 에 담아 돌려줍니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-building-profile-autofill https://apick.app/mcp/building-profile-autofill \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `building_profile_autofill`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `building_profile_autofill` — 매물 정보 자동완성

## 입력과 호출 예시

### `building_profile_autofill` — 매물 정보 자동완성

Auto-fill Korean building listing fields (floors, households, parking, elevators, structure, approval date) from the building register in one call. PNU 하나로 건축물대장 표제부와 기본개요를 조회해 매물 등록에 필요한 층수·세대·가구수·주차·승강기·구조·사용승인일을 한 묶음으로 채워 줍니다. 부속건축물은 빼고 동별로 정리합니다. 표제부 또는 기본개요 중 하나라도 읽히면 과금되고, 둘 다 읽히지 않으면 과금되지 않습니다. 기본개요 조회를 두 번 부르지 않습니다. 표제부와 기본개요를 각각 한 번씩만 조회합니다. 동이 여럿이면 전체 동을 detail.buildings 에 담아 돌려줍니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `pnu` | string | 선택 | 필지고유번호 19자리. 없으면 시군구·법정동·본번으로 보냅니다. |
| `sigunguCd` | string | 선택 | 시군구 코드 5자리(PNU 대신 쓸 때) |
| `bjdongCd` | string | 선택 | 법정동 코드 5자리(PNU 대신 쓸 때) |
| `bun` | string | 선택 | 본번(PNU 대신 쓸 때) |
| `ji` | string | 선택 | 부번. 없으면 0 |
| `dongNm` | string | 선택 | 동 이름. 예: 101동. 한 동만 채울 때 지정합니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/building_profile_autofill \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
