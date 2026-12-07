---
name: apick-real-estate-price
description: "아파트·주택 실거래가와 전월세, 공시지가·공시가격 추이, 상가 기준시가, 토지 정보를 조회합니다. Use when the user asks for: 실거래가, 전월세, 공시지가, 공시가격, 토지정보. (APICK MCP: Korean real estate trade and rent prices, official land and property price history)"
---

# APICK Real Estate Price

아파트·주택 실거래가와 전월세, 공시지가·공시가격 추이, 상가 기준시가, 토지 정보를 조회합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-real-estate-price https://apick.app/mcp/real-estate-price \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `land_rt_price`, `rtms_trade`, `rtms_rent`, `public_price`, `std_price_commercial`, `land_info`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `land_rt_price` — 부동산 실거래가 조회
- `rtms_trade` — 매매 시장 분석
- `rtms_rent` — 전월세 시장 분석
- `public_price` — 공시가격 추이 분석
- `std_price_commercial` — 상가·오피스텔 기준시가
- `land_info` — 토지 종합 분석

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
