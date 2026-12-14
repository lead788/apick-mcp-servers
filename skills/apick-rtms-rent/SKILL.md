---
name: apick-rtms-rent
description: "지역·월별 전월세 실거래를 집계해 전세 비중, 보증금·월세 분포, 보증금 대비 연월세 비율, 갱신 계약 비중을 분석하고 같은 단지 매매가로 전세가율을 계산합니다. 응답은 summary·distribution·complexes·jeonse_ratio·insights 입니다. Use when the user asks for: 전월세 시장 분석, rtms rent. (APICK MCP: Analyze Korean rent transactions into jeonse share, deposit and monthly-rent bands,...)"
---

# APICK 전월세 시장 분석

지역·월별 전월세 실거래를 집계해 전세 비중, 보증금·월세 분포, 보증금 대비 연월세 비율, 갱신 계약 비중을 분석하고 같은 단지 매매가로 전세가율을 계산합니다. 응답은 summary·distribution·complexes·jeonse_ratio·insights 입니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-rtms-rent https://apick.app/mcp/rtms-rent \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `rtms_rent`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `rtms_rent` — 전월세 시장 분석

## 입력과 호출 예시

### `rtms_rent` — 전월세 시장 분석

Analyze Korean rent transactions into jeonse share, deposit and monthly-rent bands, annual-rent-to-deposit ratio, renewal share, and jeonse ratio against same-complex sale prices. 지역·월별 전월세 실거래를 집계해 전세 비중, 보증금·월세 분포, 보증금 대비 연월세 비율, 갱신 계약 비중을 분석하고 같은 단지 매매가로 전세가율을 계산합니다. 응답은 summary·distribution·complexes·jeonse_ratio·insights 입니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `lawdCd` | string | 필수 | 지역코드 (법정동코드 앞 5자리, 예: 11110) |
| `dealYmd` | string | 필수 | 계약년월 (YYYYMM, 예: 202601) |
| `propertyType` | string | 선택 | 부동산 유형 (기본 apt) |
| `pageNo` | integer | 선택 | 페이지 번호 (기본 1) |
| `numOfRows` | integer | 선택 | 페이지당 결과 수 (기본 10, 최대 1000) |
| `includeTrade` | boolean | 선택 | 같은 단지 매매가와 비교한 전세가율(jeonse_ratio) 포함 여부 (기본 true) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/rtms_rent \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"lawdCd":"<lawdCd>","dealYmd":"<dealYmd>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
