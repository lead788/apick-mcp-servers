---
name: apick-rent-loan-rate-by-segment
description: "대출연월·CB등급·직업·주택유형·연령·소득·부채 구간별 전세자금대출 금리를 조회합니다. Use when the user asks for: 전세자금대출 고객 특성별 금리, rent loan rate by segment. (APICK MCP: Look up jeonse loan rates by month, credit grade, job, housing type, age, income and debt.)"
---

# APICK 전세자금대출 고객 특성별 금리

대출연월·CB등급·직업·주택유형·연령·소득·부채 구간별 전세자금대출 금리를 조회합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-rent-loan-rate-by-segment https://apick.app/mcp/rent-loan-rate-by-segment \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `rent_loan_rate_by_segment`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `rent_loan_rate_by_segment` — 전세자금대출 고객 특성별 금리

## 입력과 호출 예시

### `rent_loan_rate_by_segment` — 전세자금대출 고객 특성별 금리

Look up jeonse loan rates by month, credit grade, job, housing type, age, income and debt. 대출연월·CB등급·직업·주택유형·연령·소득·부채 구간별 전세자금대출 금리를 조회합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `loanYm` | string | 선택 | 대출 연월 YYYYMM 또는 코드 (생략 시 기본값) |
| `cbGrd` | string | 선택 | CB 등급 코드 (생략 시 기본값) |
| `jobCd` | string | 선택 | 직업 코드 (생략 시 기본값) |
| `houseTycd` | string | 선택 | 주택 유형 코드 (생략 시 기본값) |
| `age` | string | 선택 | 연령 구간 코드 (생략 시 기본값) |
| `income` | string | 선택 | 소득 구간 코드 (생략 시 기본값) |
| `debt` | string | 선택 | 부채 구간 코드 (생략 시 기본값) |
| `pageNo` | string | 선택 | 페이지 번호 (1 이상의 정수) (생략 시 기본값) |
| `numOfRows` | string | 선택 | 페이지당 행 수 (1 이상의 정수) (생략 시 기본값) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/rent_loan_rate_by_segment \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
