---
name: apick-corporate-disclosure
description: "상장·외감 법인의 공시 목록, 공시 대상 기업 개요, 재무제표와 재무 추이, 주주·임원·자사주 현황, 기업 종합 리포트, 법인 개황을 조회합니다. Use when the user asks for: 기업공시, 재무제표, 기업개요, 재무추이, 지배구조, 기업실사, 기업기본정보, 법인개황, 법인등록번호. (APICK MCP: Korean corporate disclosures, company profiles, financial trends and ownership)"
---

# APICK Corporate Disclosure

상장·외감 법인의 공시 목록, 공시 대상 기업 개요, 재무제표와 재무 추이, 주주·임원·자사주 현황, 기업 종합 리포트, 법인 개황을 조회합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-corporate-disclosure https://apick.app/mcp/corporate-disclosure \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `dart_disclosure`, `dart_company`, `dart_financials`, `corp_finance`, `dart_financial_trend`, `dart_ownership` 외 2개.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `dart_disclosure` — 공시 이벤트 분석
- `dart_company` — 기업 스냅샷
- `dart_financials` — 재무 건전성 분석
- `corp_finance` — 기업 재무정보
- `dart_financial_trend` — 재무 추이 분석
- `dart_ownership` — 주주·임원·자사주 현황
- `dart_company_report` — 기업 종합 리포트
- `corp_outline_lookup` — 기업 개황 조회

## 입력과 호출 예시

### `dart_disclosure` — 공시 이벤트 분석

Analyze Korean corporate disclosures into event types, per-company density and high-risk timelines. 기업 공시를 유형별(자본변동·인수합병·소송·실적·정기공시 등)로 분류하고, 기업별 공시 밀도와 위험 공시 타임라인을 분석합니다. 응답은 summary·distribution·timeline·high_risk·insights 이며 원문 목록은 제공하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `corpCode` | string | 선택 | 기업 고유번호 (8자리). 생략하면 회사명으로 자동 조회 |
| `corpName` | string | 선택 | 회사명 (고유번호 생략 시 자동 변환) |
| `startDate` | string | 선택 | 조회 시작일 (YYYYMMDD) |
| `endDate` | string | 선택 | 조회 종료일 (YYYYMMDD) |
| `pageNo` | integer | 선택 | 페이지 번호 (기본 1) |
| `numOfRows` | integer | 선택 | 페이지당 결과 수 (기본 10, 최대 100) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/dart_disclosure \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `dart_company` — 기업 스냅샷

Build a Korean company snapshot: profile with listing status and age, recent 90-day disclosure events and risk flags. 기업 개황에 최근 90일 공시 이벤트 요약과 위험 신호를 결합해 상장구분·업력·위험공시를 한 장으로 정리합니다. 응답은 company·recent_events·risk_flags·insights 이며, 최근 공시 조회가 실패하면 recent_events 는 null 입니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `corpCode` | string | 선택 | 기업 고유번호 (8자리). 생략하면 회사명으로 자동 조회 |
| `corpName` | string | 선택 | 회사명 (고유번호 생략 시 자동 변환) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/dart_company \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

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

### `corp_finance` — 기업 재무정보

Get a company financial package by corporate registration number and year. 요약재무제표·재무상태표·손익계산서를 한 번에 조회하고 부채비율·영업이익률·ROA·ROE·전년 대비 성장률을 계산해 돌려줍니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `crno` | string | 필수 | 법인등록번호 (13자리, 하이픈 없이) |
| `bizYear` | string | 선택 | 사업연도 (YYYY, 생략하면 가장 최근 연도) |
| `type` | string | 선택 | 조회 항목 (기본 all=통합) |
| `scope` | string | 선택 | 연결·별도 구분 (기본 all) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/corp_finance \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"crno":"<crno>"}'
```

### `dart_financial_trend` — 재무 추이 분석

Analyze multi-year Korean company financial trends: yearly revenue, profit, assets, debt and equity, ratios, revenue CAGR and consecutive loss signals. 최근 3~5년 재무제표를 읽어 연도별 주요 계정과 비율, 매출 연평균성장률, 연속 적자·매출 감소 신호를 정리합니다. 응답은 corp·summary·years·trend·flags·insights·warnings 이며 계정 원문 목록은 제공하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `corpCode` | string | 선택 | 기업 고유번호 (8자리). 생략하면 회사명으로 자동 조회 |
| `corpName` | string | 선택 | 회사명 (고유번호 생략 시 자동 변환) |
| `years` | integer | 선택 | 조회 연수 (1~5, 기본 3) |
| `bsnsYear` | string | 선택 | 기준 사업연도 (YYYY, 2015년 이후). 생략하면 최근 연도부터 확인 |
| `reprtCode` | string | 선택 | 보고서 코드 (11011 사업, 11012 반기, 11013 1분기, 11014 3분기 / 기본 사업) |
| `fsDiv` | string | 선택 | 연결(CFS)/개별(OFS) 구분 (기본 CFS) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/dart_financial_trend \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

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

### `dart_company_report` — 기업 종합 리포트

Build a Korean company due-diligence report: profile, recent 90-day disclosures, multi-year financial trend, ownership and governance, risk signals, checklist and supporting references. 기업 개황, 최근 90일 공시, 재무 추이, 주주·임원·자사주를 한 번에 조회해 위험 신호·확인 항목·근거 자료로 정리합니다. 재무·지배구조 조회가 실패하면 warnings 와 함께 부분 결과를 돌려주며, 조회 시점 공시 기재 기준 참고 자료입니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `corpCode` | string | 선택 | 기업 고유번호 (8자리). 생략하면 회사명으로 자동 조회 |
| `corpName` | string | 선택 | 회사명 (고유번호 생략 시 자동 변환) |
| `years` | integer | 선택 | 재무 추이 조회 연수 (1~5, 기본 3) |
| `bsnsYear` | string | 선택 | 기준 사업연도 (YYYY, 2015년 이후). 생략하면 최근 연도 |
| `reprtCode` | string | 선택 | 보고서 코드 (11011 사업, 11012 반기, 11013 1분기, 11014 3분기 / 기본 사업) |
| `fsDiv` | string | 선택 | 연결(CFS)/개별(OFS) 구분 (기본 CFS) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/dart_company_report \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `corp_outline_lookup` — 기업 개황 조회

Look up Korean corporation outline information by name, business number, or corporation number. 법인명·사업자번호·법인번호 중 하나로 금융위원회 기업기본정보를 조회합니다. 입력이 없거나 조회에 실패하면 과금되지 않습니다. 기업기본정보는 공개 자료이며 실제 등기와 차이가 있을 수 있습니다. 조회에 실패하면 포인트가 차감되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 선택 | 법인명입니다. 상호 등 법인명으로 조회합니다. |
| `biz_no` | string | 선택 | 사업자등록번호(숫자 10자리)입니다. 법인명보다 우선합니다. |
| `corp_no` | string | 선택 | 법인등록번호입니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/corp_outline_lookup \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
