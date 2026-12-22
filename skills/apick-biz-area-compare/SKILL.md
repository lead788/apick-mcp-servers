---
name: apick-biz-area-compare
description: "두 주소(또는 좌표)와 반경을 넣으면 같은 반경 기준으로 두 상권의 사업장 수와 최근 1년 폐업 수를 비교해 A가 더 많은지 예/아니오로 판정합니다. 창업 후보지 비교에 씁니다. 두 상권 집계를 모두 읽었으면 과금됩니다. 한쪽이라도 조회하지 못하면 과금되지 않습니다. Use when the user asks for: 상권 A/B 비교, biz area compare. (APICK MCP: Compare registered business counts of two areas at the same radius and judge whether A has more...)"
---

# APICK 상권 A/B 비교

두 주소(또는 좌표)와 반경을 넣으면 같은 반경 기준으로 두 상권의 사업장 수와 최근 1년 폐업 수를 비교해 A가 더 많은지 예/아니오로 판정합니다. 창업 후보지 비교에 씁니다. 두 상권 집계를 모두 읽었으면 과금됩니다. 한쪽이라도 조회하지 못하면 과금되지 않습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-biz-area-compare https://apick.app/mcp/biz-area-compare \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `biz_area_compare`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `biz_area_compare` — 상권 A/B 비교

## 입력과 호출 예시

### `biz_area_compare` — 상권 A/B 비교

Compare registered business counts of two areas at the same radius and judge whether A has more than B. 두 주소(또는 좌표)와 반경을 넣으면 같은 반경 기준으로 두 상권의 사업장 수와 최근 1년 폐업 수를 비교해 A가 더 많은지 예/아니오로 판정합니다. 창업 후보지 비교에 씁니다. 두 상권 집계를 모두 읽었으면 과금됩니다. 한쪽이라도 조회하지 못하면 과금되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `addressA` | string | 필수 | 첫 번째 상권 주소(A) |
| `addressB` | string | 필수 | 두 번째 상권 주소(B) |
| `radius` | number | 선택 | 반경(m). 기본 500, 최대 3000 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/biz_area_compare \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"addressA":"<addressA>","addressB":"<addressB>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
