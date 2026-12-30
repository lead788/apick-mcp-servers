---
name: apick-biz-change-feed
description: "기준일 이후 개업·폐업 업체를 조회합니다. 이미 받은 업체는 제외합니다. Use when the user asks for: 개업·폐업 업체 조회, biz change feed. (APICK MCP: Korean businesses opened or closed since a date; already delivered ones are excluded.)"
---

# APICK 개업·폐업 업체 조회

기준일 이후 개업·폐업 업체를 조회합니다. 이미 받은 업체는 제외합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-biz-change-feed https://apick.app/mcp/biz-change-feed \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `biz_change_feed`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `biz_change_feed` — 개업·폐업 업체 조회

## 입력과 호출 예시

### `biz_change_feed` — 개업·폐업 업체 조회

Korean businesses opened or closed since a date; already delivered ones are excluded. 기준일 이후 개업·폐업 업체를 조회합니다. 이미 받은 업체는 제외합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `type` | string | 필수 | open 또는 close |
| `from` | string | 필수 | 기준일 YYYY-MM-DD |
| `sido` | string | 선택 | 시·도 (sido 또는 industry 중 하나 필수) |
| `sigungu` | string | 선택 | 시·군·구 |
| `industry` | string | 선택 | 업종 |
| `limit` | number | 선택 | 건수(기본 100, 최대 500) |
| `include_contact` | boolean | 선택 | 전화번호·이메일 포함(담긴 건은 단가가 높습니다) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/biz_change_feed \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"type":"<type>","from":"<from>","sido":"<sido>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
