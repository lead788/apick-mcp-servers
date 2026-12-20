---
name: apick-building-area-check
description: "건축물대장 전유공용면적에서 전유면적·공용면적을 합산해 ㎡와 평으로 알려 주고, 기준 면적(기본 60㎡, min_area 로 변경) 이상인지 예/아니오로 판정합니다. 기준 면적 미만이어도(아니오) 조회가 정상으로 끝났으므로 과금됩니다. 전유공용면적 행이 없거나 면적이 비어 있으면 판정하지 않고 과금되지 않습니다. Use when the user asks for: 건물 전유면적 확인(기준 면적 이상 여부), building area check. (APICK MCP: Check from the Korean building register whether a building or unit's exclusive area meets a...)"
---

# APICK 건물 전유면적 확인(기준 면적 이상 여부)

건축물대장 전유공용면적에서 전유면적·공용면적을 합산해 ㎡와 평으로 알려 주고, 기준 면적(기본 60㎡, min_area 로 변경) 이상인지 예/아니오로 판정합니다. 기준 면적 미만이어도(아니오) 조회가 정상으로 끝났으므로 과금됩니다. 전유공용면적 행이 없거나 면적이 비어 있으면 판정하지 않고 과금되지 않습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-building-area-check https://apick.app/mcp/building-area-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `building_area_check`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `building_area_check` — 건물 전유면적 확인(기준 면적 이상 여부)

## 입력과 호출 예시

### `building_area_check` — 건물 전유면적 확인(기준 면적 이상 여부)

Check from the Korean building register whether a building or unit's exclusive area meets a threshold (default 60 square meters). 건축물대장 전유공용면적에서 전유면적·공용면적을 합산해 ㎡와 평으로 알려 주고, 기준 면적(기본 60㎡, min_area 로 변경) 이상인지 예/아니오로 판정합니다. 기준 면적 미만이어도(아니오) 조회가 정상으로 끝났으므로 과금됩니다. 전유공용면적 행이 없거나 면적이 비어 있으면 판정하지 않고 과금되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `pnu` | string | 선택 | 필지고유번호 19자리. 없으면 시군구·법정동·본번으로 보냅니다. |
| `sigunguCd` | string | 선택 | 시군구 코드 5자리(PNU 대신 쓸 때) |
| `bjdongCd` | string | 선택 | 법정동 코드 5자리(PNU 대신 쓸 때) |
| `bun` | string | 선택 | 본번(PNU 대신 쓸 때) |
| `ji` | string | 선택 | 부번. 없으면 0 |
| `dongNm` | string | 선택 | 동 이름. 예: 101동 |
| `hoNm` | string | 선택 | 호 이름. 예: 301호 |
| `min_area` | number | 선택 | 비교할 기준 전유면적(㎡, 1~10000). 없으면 60 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/building_area_check \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
