---
name: apick-geo-intel-living-pop-district
description: "서울 생활인구 (자치구 일별) Use when the user asks for: 서울 생활인구 (자치구 일별), geo intel living pop district. (APICK MCP: Fetch Seoul living population daily summary by autonomous district (gu).)"
---

# APICK 서울 생활인구 (자치구 일별)

서울 생활인구 (자치구 일별)

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-geo-intel-living-pop-district https://apick.app/mcp/geo-intel-living-pop-district \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `geo_intel_living_pop_district`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `geo_intel_living_pop_district` — 서울 생활인구 (자치구 일별)

## 입력과 호출 예시

### `geo_intel_living_pop_district` — 서울 생활인구 (자치구 일별)

Fetch Seoul living population daily summary by autonomous district (gu).

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `sigunguCd` | string | 선택 | 자치구 코드 5자리(예: 11110) 또는 시도 2자리(11) |
| `date` | string | 선택 | 기준일 YYYYMMDD |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/geo_intel_living_pop_district \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
