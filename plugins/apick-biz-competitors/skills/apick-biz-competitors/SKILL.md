---
name: apick-biz-competitors
description: "상권 경쟁 사업체 목록 Use when the user asks for: 상권 경쟁 사업체 목록, biz competitors. (APICK MCP: List competitor businesses of a given industry near an address or coordinate sorted by distance.)"
---

# APICK 상권 경쟁 사업체 목록

상권 경쟁 사업체 목록

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-biz-competitors https://apick.app/mcp/biz-competitors \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `biz_competitors`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `biz_competitors` — 상권 경쟁 사업체 목록

## 입력과 호출 예시

### `biz_competitors` — 상권 경쟁 사업체 목록

List competitor businesses of a given industry near an address or coordinate sorted by distance.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `industry` | string | 선택 | 업종명(예: 일반음식점, 커피숍) 또는 업종 그룹명 |
| `address` | string | 선택 | 주소. 좌표(x·y)와 둘 중 하나 필요 |
| `x` | number | 선택 | 경도(또는 경도·위도 point) |
| `y` | number | 선택 | 위도 |
| `point` | string | 선택 | 좌표 "경도,위도" |
| `radius` | number | 선택 | 반경(m). 100~2000, 기본 500 |
| `limit` | integer | 선택 | 최대 건수 1~100, 기본 20 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/biz_competitors \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
