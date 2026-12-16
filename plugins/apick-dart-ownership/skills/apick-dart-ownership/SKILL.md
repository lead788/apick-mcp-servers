---
name: apick-dart-ownership
description: "최대주주·특수관계인 지분, 임원 구성(등기·사외이사 수), 주식 총수와 자사주 취득·처분 현황을 기준 연도 보고서에서 정리합니다. 임원은 성명·직위·등기 구분·상근 여부·임기 만료일만 제공합니다. Use when the user asks for: 주주·임원·자사주 현황, dart ownership. (APICK MCP: Summarize Korean company ownership and governance: largest shareholder and related-party stakes,...)"
---

# APICK 주주·임원·자사주 현황

최대주주·특수관계인 지분, 임원 구성(등기·사외이사 수), 주식 총수와 자사주 취득·처분 현황을 기준 연도 보고서에서 정리합니다. 임원은 성명·직위·등기 구분·상근 여부·임기 만료일만 제공합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-dart-ownership https://apick.app/mcp/dart-ownership \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `dart_ownership`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `dart_ownership` — 주주·임원·자사주 현황

## 입력과 호출 예시

### `dart_ownership` — 주주·임원·자사주 현황

Summarize Korean company ownership and governance: largest shareholder and related-party stakes, executive composition, share totals and treasury stock movements. 최대주주·특수관계인 지분, 임원 구성(등기·사외이사 수), 주식 총수와 자사주 취득·처분 현황을 기준 연도 보고서에서 정리합니다. 임원은 성명·직위·등기 구분·상근 여부·임기 만료일만 제공합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `corpCode` | string | 선택 | 기업 고유번호 (8자리). 생략하면 회사명으로 자동 조회 |
| `corpName` | string | 선택 | 회사명 (고유번호 생략 시 자동 변환) |
| `bsnsYear` | string | 선택 | 사업연도 (YYYY, 2015년 이후). 생략하면 최근 연도 |
| `reprtCode` | string | 선택 | 보고서 코드 (11011 사업, 11012 반기, 11013 1분기, 11014 3분기 / 기본 사업) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/dart_ownership \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
