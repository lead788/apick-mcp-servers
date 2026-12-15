---
name: apick-dart-financials
description: "재무제표 계정에서 영업이익률·순이익률·부채비율·유동비율·ROE·ROA와 전기 대비 성장률을 계산하고 적자·과다부채 신호를 표시합니다. 응답은 summary·metrics·distribution·flags·insights 이며 계정 원문 목록은 제공하지 않습니다. Use when the user asks for: 재무 건전성 분석, dart financials. (APICK MCP: Compute Korean company financial health: margins, debt and current ratios, ROE/ROA,...)"
---

# APICK 재무 건전성 분석

재무제표 계정에서 영업이익률·순이익률·부채비율·유동비율·ROE·ROA와 전기 대비 성장률을 계산하고 적자·과다부채 신호를 표시합니다. 응답은 summary·metrics·distribution·flags·insights 이며 계정 원문 목록은 제공하지 않습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-dart-financials https://apick.app/mcp/dart-financials \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `dart_financials`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `dart_financials` — 재무 건전성 분석

## 입력과 호출 예시

### `dart_financials` — 재무 건전성 분석

Compute Korean company financial health: margins, debt and current ratios, ROE/ROA, year-over-year growth and distress flags. 재무제표 계정에서 영업이익률·순이익률·부채비율·유동비율·ROE·ROA와 전기 대비 성장률을 계산하고 적자·과다부채 신호를 표시합니다. 응답은 summary·metrics·distribution·flags·insights 이며 계정 원문 목록은 제공하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `corpCode` | string | 선택 | 기업 고유번호 (8자리). 생략하면 회사명으로 자동 조회 |
| `corpName` | string | 선택 | 회사명 (고유번호 생략 시 자동 변환) |
| `bsnsYear` | string | 필수 | 사업연도 (YYYY, 2015년 이후) |
| `reprtCode` | string | 선택 | 보고서 코드 (11011 사업, 11012 반기, 11013 1분기, 11014 3분기 / 기본 사업) |
| `fsDiv` | string | 선택 | 연결(CFS)/개별(OFS) 구분 (기본 CFS) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/dart_financials \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"bsnsYear":"<bsnsYear>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
