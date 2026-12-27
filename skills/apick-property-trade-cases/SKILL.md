---
name: apick-property-trade-cases
description: "주소 또는 PNU와 부동산 유형(아파트·연립다세대·단독다가구·오피스텔·분양권·상업업무·토지·공장·지식산업센터)으로 기준일자 주변의 매매 거래를 같은 필지와 같은 법정동으로 나눠 돌려줍니다. 거래가 없으면 found=false 이고 과금하지 않습니다. Use when the user asks for: 부동산 거래사례 조회, property trade cases. (APICK MCP: Look up Korean real-estate sale cases by address or PNU and property type.)"
---

# APICK 부동산 거래사례 조회

주소 또는 PNU와 부동산 유형(아파트·연립다세대·단독다가구·오피스텔·분양권·상업업무·토지·공장·지식산업센터)으로 기준일자 주변의 매매 거래를 같은 필지와 같은 법정동으로 나눠 돌려줍니다. 거래가 없으면 found=false 이고 과금하지 않습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-property-trade-cases https://apick.app/mcp/property-trade-cases \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `property_trade_cases`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `property_trade_cases` — 부동산 거래사례 조회

## 입력과 호출 예시

### `property_trade_cases` — 부동산 거래사례 조회

Look up Korean real-estate sale cases by address or PNU and property type. 주소 또는 PNU와 부동산 유형(아파트·연립다세대·단독다가구·오피스텔·분양권·상업업무·토지·공장·지식산업센터)으로 기준일자 주변의 매매 거래를 같은 필지와 같은 법정동으로 나눠 돌려줍니다. 거래가 없으면 found=false 이고 과금하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `property_type` | string | 필수 | 부동산 유형 (지식산업센터는 factory) |
| `address` | string | 선택 | 도로명 또는 지번 주소 (pnu를 주지 않으면 필수) |
| `pnu` | string | 선택 | 필지번호 19자리 (address 대신 사용) |
| `base_date` | string | 선택 | 기준일자 YYYY-MM-DD (생략하면 오늘) |
| `period_months` | integer | 선택 | 기준일자 이전 조회 개월 수 1~36 (기본 12) |
| `area_sqm` | number | 선택 | 면적(㎡). 주면 5% 이내 거래만 |
| `limit` | integer | 선택 | 묶음별 최대 건수 1~200 (기본 100) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/property_trade_cases \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"property_type":"<property_type>","address":"<address>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
