---
name: apick-biz-monthly-sales-estimate
description: "서울시 골목상권 분기 추정매출로 상권 전체·점포 수 기준 월평균 매출을 추정해 예/아니오 봉투로 답합니다. 출점·임대료 협상 전 상권 규모를 가늠할 때 씁니다. 서울시 추정 모델의 추정치이며 실제 매출이 아닙니다. 분기 추정매출을 읽어 월평균으로 추정했으면(예) 과금됩니다. 해당 분기 자료가 없으면 과금되지 않습니다. 추정치는 서울시 모델 산출물이며 개별 점포의 실제 결제 매출과 차이가 있을 수 있으니 참고용으로 확인하세요. Use when the user asks for: 상권 월매출 추정, biz monthly sales estimate. (APICK MCP: Estimate average monthly sales for a Seoul alley commercial district from quarterly estimated...)"
---

# APICK 상권 월매출 추정

서울시 골목상권 분기 추정매출로 상권 전체·점포 수 기준 월평균 매출을 추정해 예/아니오 봉투로 답합니다. 출점·임대료 협상 전 상권 규모를 가늠할 때 씁니다. 서울시 추정 모델의 추정치이며 실제 매출이 아닙니다. 분기 추정매출을 읽어 월평균으로 추정했으면(예) 과금됩니다. 해당 분기 자료가 없으면 과금되지 않습니다. 추정치는 서울시 모델 산출물이며 개별 점포의 실제 결제 매출과 차이가 있을 수 있으니 참고용으로 확인하세요.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-biz-monthly-sales-estimate https://apick.app/mcp/biz-monthly-sales-estimate \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `biz_monthly_sales_estimate`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `biz_monthly_sales_estimate` — 상권 월매출 추정

## 입력과 호출 예시

### `biz_monthly_sales_estimate` — 상권 월매출 추정

Estimate average monthly sales for a Seoul alley commercial district from quarterly estimated sales data. 서울시 골목상권 분기 추정매출로 상권 전체·점포 수 기준 월평균 매출을 추정해 예/아니오 봉투로 답합니다. 출점·임대료 협상 전 상권 규모를 가늠할 때 씁니다. 서울시 추정 모델의 추정치이며 실제 매출이 아닙니다. 분기 추정매출을 읽어 월평균으로 추정했으면(예) 과금됩니다. 해당 분기 자료가 없으면 과금되지 않습니다. 추정치는 서울시 모델 산출물이며 개별 점포의 실제 결제 매출과 차이가 있을 수 있으니 참고용으로 확인하세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `quarter` | string | 필수 | 분기 코드 5자리(예: 20263 = 2026년 3분기). |
| `adm_cd` | string | 선택 | 행정동 코드로 좁힐 때 씁니다. 생략하면 분기 전체입니다. |
| `trdar_cd` | string | 선택 | 상권 코드로 좁힐 때 씁니다. 생략하면 분기 전체입니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/biz_monthly_sales_estimate \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"quarter":"<quarter>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
