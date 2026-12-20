---
name: apick-sanctions-screening
description: "이름·생년월일·국가를 공개 제재명단과 비교해 제재 대상일 가능성(status: possible_match·weak_match·no_match)과 후보 목록을 안내합니다. 법적 판단이나 제재 대상 확정이 아니며 동명이인일 수 있습니다. 조회가 정상적으로 끝나면 결과 건수와 관계없이 60P가 차감되고, 입력 오류·자료 준비 중 오류로 data.error 가 오면 0P입니다. Use when the user asks for: 제재명단 조회(AML 스크리닝), sanctions screening. (APICK MCP: Screen a name against public sanctions lists for AML / counterparty due diligence.)"
---

# APICK 제재명단 조회(AML 스크리닝)

이름·생년월일·국가를 공개 제재명단과 비교해 제재 대상일 가능성(status: possible_match·weak_match·no_match)과 후보 목록을 안내합니다. 법적 판단이나 제재 대상 확정이 아니며 동명이인일 수 있습니다. 조회가 정상적으로 끝나면 결과 건수와 관계없이 60P가 차감되고, 입력 오류·자료 준비 중 오류로 data.error 가 오면 0P입니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-sanctions-screening https://apick.app/mcp/sanctions-screening \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `sanctions_screening`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `sanctions_screening` — 제재명단 조회(AML 스크리닝)

## 입력과 호출 예시

### `sanctions_screening` — 제재명단 조회(AML 스크리닝)

Screen a name against public sanctions lists for AML / counterparty due diligence. 이름·생년월일·국가를 공개 제재명단과 비교해 제재 대상일 가능성(status: possible_match·weak_match·no_match)과 후보 목록을 안내합니다. 법적 판단이나 제재 대상 확정이 아니며 동명이인일 수 있습니다. 조회가 정상적으로 끝나면 결과 건수와 관계없이 60P가 차감되고, 입력 오류·자료 준비 중 오류로 data.error 가 오면 0P입니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 조회할 이름(2자 이상) |
| `birth_date` | string | 선택 | 생년월일 YYYYMMDD(8자리) 또는 연도 YYYY(4자리). YYYY-MM-DD 형식도 허용 |
| `country` | string | 선택 | ISO 2자리 국가 코드(예: KP, RU) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/sanctions_screening \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
