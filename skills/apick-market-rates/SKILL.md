---
name: apick-market-rates
description: "암호화폐 통합 시세·김치프리미엄, 환율, 국내외 대출·기준 금리. Use when the user asks for: 환율, 암호화폐시세, 김치프리미엄, 금리. (APICK MCP: Crypto market prices, exchange rates and Korean and international interest rates)"
---

# APICK Market Rates

암호화폐 통합 시세·김치프리미엄, 환율, 국내외 대출·기준 금리.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-market-rates https://apick.app/mcp/market-rates \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `crypto_market`, `exchange_rate`, `loan_interest_rate`, `intl_interest_rate`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `crypto_market` — 암호화폐 통합 시세·김치프리미엄
- `exchange_rate` — 환율 조회(월평균·연평균·일별)
- `loan_interest_rate` — 대출금리 조회
- `intl_interest_rate` — 국제금리 조회

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
