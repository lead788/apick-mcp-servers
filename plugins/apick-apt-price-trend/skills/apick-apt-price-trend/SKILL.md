---
name: apick-apt-price-trend
description: "법정동과 기준월을 넣으면 최근 최대 3개월 매매 실거래의 중위가·㎡당 가격·거래량 변화를 정리합니다. 단지명을 넣으면 해당 단지만 추려 줍니다. 최근 거래가 확인되면 과금됩니다. 조회한 모든 달에 거래가 없거나 입력이 잘못되면 과금되지 않습니다. Use when the user asks for: 아파트 시세 추이, apt price trend. (APICK MCP: Summarize apartment sale price trend over recent months by area or complex.)"
---

# APICK 아파트 시세 추이

법정동과 기준월을 넣으면 최근 최대 3개월 매매 실거래의 중위가·㎡당 가격·거래량 변화를 정리합니다. 단지명을 넣으면 해당 단지만 추려 줍니다. 최근 거래가 확인되면 과금됩니다. 조회한 모든 달에 거래가 없거나 입력이 잘못되면 과금되지 않습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-apt-price-trend https://apick.app/mcp/apt-price-trend \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `apt_price_trend`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `apt_price_trend` — 아파트 시세 추이

## 입력과 호출 예시

### `apt_price_trend` — 아파트 시세 추이

Summarize apartment sale price trend over recent months by area or complex. 법정동과 기준월을 넣으면 최근 최대 3개월 매매 실거래의 중위가·㎡당 가격·거래량 변화를 정리합니다. 단지명을 넣으면 해당 단지만 추려 줍니다. 최근 거래가 확인되면 과금됩니다. 조회한 모든 달에 거래가 없거나 입력이 잘못되면 과금되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `lawdCd` | string | 필수 | 지역코드(법정동코드 앞 5자리). 예: 11680 |
| `dealYmd` | string | 필수 | 기준 계약년월 YYYYMM. 예: 202611 |
| `complex` | string | 선택 | 단지명 일부. 생략하면 지역 전체 중위가를 사용합니다. |
| `months` | number | 선택 | 조회 개월 수(1~3, 기본 3). |
| `propertyType` | string | 선택 | 부동산 유형 코드. 생략 시 아파트. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/apt_price_trend \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"lawdCd":"<lawdCd>","dealYmd":"<dealYmd>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
