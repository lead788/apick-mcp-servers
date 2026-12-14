---
name: apick-biz-search-stats
description: "조건에 맞는 사업자의 시도별·업종별·규모별·휴폐업 상태별 분포와 연락처 보유율 통계를 집계합니다. 목록 대신 집계 결과를 돌려줍니다. Use when the user asks for: 사업자 통계·시장 분석, biz search stats. (APICK MCP: Aggregate Korean business statistics by region, industry, size, status and contact-channel coverage.)"
---

# APICK 사업자 통계·시장 분석

조건에 맞는 사업자의 시도별·업종별·규모별·휴폐업 상태별 분포와 연락처 보유율 통계를 집계합니다. 목록 대신 집계 결과를 돌려줍니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-biz-search-stats https://apick.app/mcp/biz-search-stats \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `biz_search_stats`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `biz_search_stats` — 사업자 통계·시장 분석

## 입력과 호출 예시

### `biz_search_stats` — 사업자 통계·시장 분석

Aggregate Korean business statistics by region, industry, size, status and contact-channel coverage. 조건에 맞는 사업자의 시도별·업종별·규모별·휴폐업 상태별 분포와 연락처 보유율 통계를 집계합니다. 목록 대신 집계 결과를 돌려줍니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `keyword` | string | 선택 | 상호명·대표자명·주소·업종 통합 키워드 (예: 강남구 커피) |
| `company_name` | string | 선택 | 회사명(상호) 일부 또는 전체 |
| `ceo_name` | string | 선택 | 대표자명 |
| `biz_no` | string | 선택 | 사업자등록번호 10자리(하이픈 가능) |
| `corp_no` | string | 선택 | 법인등록번호 13자리(하이픈 가능) |
| `sido` | string | 선택 | 시·도 (예: 서울특별시, 경기도) |
| `sigungu` | string | 선택 | 시·군·구 (예: 강남구) |
| `industry` | string | 선택 | 업종명 또는 업종 분류명 (예: 소프트웨어, 요식업) |
| `employees` | string | 선택 | 근로자수 구간 |
| `status` | string | 선택 | 사업자상태 (active 영업·closed 폐업·suspended 휴업) |
| `exclude_status` | string | 선택 | 뺄 상태를 쉼표로 (예: closed,suspended) |
| `fresh` | string | 선택 | 신규 창업 기간 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/biz_search_stats \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
