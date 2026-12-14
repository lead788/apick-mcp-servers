---
name: apick-public-price
description: "Analyze Korean official property price history: yearly change rates, CAGR, trend and range. PNU의 공시가격을 여러 연도로 모아 연도별 변동률·연평균 변동률(CAGR)·추세·최고/최저를 분석합니다. 응답은 summary·series·metrics·insights 이며 priceYears 로 조회 연수(1~5, 기본 3)를 정합니다. 공동주택(apart)은 한 PNU 에 세대가 수천 개라 dongNm·hoNm 으로 동·호를 지정해야 합니다. Use when the user asks for: 공시가격 추이 분석, public price. (APICK MCP: APICK Korean API: public price)"
---

# APICK 공시가격 추이 분석

Analyze Korean official property price history: yearly change rates, CAGR, trend and range. PNU의 공시가격을 여러 연도로 모아 연도별 변동률·연평균 변동률(CAGR)·추세·최고/최저를 분석합니다. 응답은 summary·series·metrics·insights 이며 priceYears 로 조회 연수(1~5, 기본 3)를 정합니다. 공동주택(apart)은 한 PNU 에 세대가 수천 개라 dongNm·hoNm 으로 동·호를 지정해야 합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-public-price https://apick.app/mcp/public-price \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `public_price`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `public_price` — 공시가격 추이 분석

## 입력과 호출 예시

### `public_price` — 공시가격 추이 분석

Analyze Korean official property price history: yearly change rates, CAGR, trend and range. PNU의 공시가격을 여러 연도로 모아 연도별 변동률·연평균 변동률(CAGR)·추세·최고/최저를 분석합니다. 응답은 summary·series·metrics·insights 이며 priceYears 로 조회 연수(1~5, 기본 3)를 정합니다. 공동주택(apart)은 한 PNU 에 세대가 수천 개라 dongNm·hoNm 으로 동·호를 지정해야 합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `pnu` | string | 필수 | 필지고유번호 (19자리) |
| `stdrYear` | string | 필수 | 공시 기준연도 (YYYY) |
| `priceType` | string | 선택 | 공시가격 유형 (기본 apart) |
| `dongNm` | string | 선택 | 공동주택 동 (apart 필수) |
| `hoNm` | string | 선택 | 공동주택 호 (apart 필수) |
| `priceYears` | integer | 선택 | 조회 연수 (1~5, 기본 3) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/public_price \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"pnu":"<pnu>","stdrYear":"<stdrYear>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
