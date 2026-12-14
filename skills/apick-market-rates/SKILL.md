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

## 입력과 호출 예시

### `crypto_market` — 암호화폐 통합 시세·김치프리미엄

Compare Korean-won crypto prices with global USDT prices and return the Korea premium (kimchi premium) per coin. 국내외 주요 거래소의 실시간 시세를 모아 원화 환산 기준가와 한국 시장 프리미엄을 함께 계산합니다. 일부 거래소가 응답하지 않으면 partial=true 로 나머지 시세만 돌려줍니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `symbols` | string | 선택 | 심볼을 쉼표로 구분 (예: BTC,ETH,XRP). 생략하면 BTC,ETH,XRP,SOL,DOGE |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/crypto_market \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `exchange_rate` — 환율 조회(월평균·연평균·일별)

Monthly and yearly average exchange rates, plus daily base rates, against the Korean won (KRW) for about 50 major currencies. 원화 기준 주요 통화의 월평균·연평균 환율(month)과 일별 매매기준율(date)을 조회합니다. month 를 생략하면 지난달, date 를 생략하면 오늘이며 둘은 함께 보낼 수 없습니다. 일별은 영업일 기준이고 비영업일이면 직전 영업일 고시를 돌려주며 as_of_date 로 실제 고시일을 알립니다. JPY·IDR·VND 는 100단위(unit=100) 값입니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `month` | string | 선택 | 조회 월 YYYYMM (예: 202609). 생략하면 지난달. 이번 달 이후는 조회 불가. date 와 함께 보낼 수 없음 |
| `date` | string | 선택 | 조회 일자 YYYYMMDD (예: 20261114). 생략하면 오늘. 일별 매매기준율 조회이며 month 와 함께 보낼 수 없음 |
| `currency` | string | 선택 | 통화 코드를 쉼표로 구분 (예: USD,JPY,EUR). 생략하면 전체 통화 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/exchange_rate \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `loan_interest_rate` — 대출금리 조회

Daily fixed base rates and yields by loan term for the requested business day. 대출기간별 고정기준금리와 유통수익률을 일자별로 조회합니다. date(YYYYMMDD)를 생략하면 오늘이고, 영업일 기준이며 비영업일이면 직전 영업일 고시를 돌려주고 as_of_date 로 실제 고시일을 알립니다. 응답은 date·as_of_date·count·rates(term·rate) 입니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `date` | string | 선택 | 조회 일자 YYYYMMDD (예: 20261114). 생략하면 오늘 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/loan_interest_rate \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `intl_interest_rate` — 국제금리 조회

Daily international interest rates (overnight RFRs such as SOFR and ESTR, term rates and CIRR) by currency and term. SOFR·ESTR·TONA 등 국제금리와 통화별 중장기 고시 금리를 일자별로 조회합니다. date(YYYYMMDD)를 생략하면 오늘이고, 영업일 기준이며 비영업일이면 직전 영업일 고시를 돌려주고 as_of_date 로 실제 고시일을 알립니다. 응답은 date·as_of_date·count·rates(currency·term·rate) 입니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `date` | string | 선택 | 조회 일자 YYYYMMDD (예: 20261114). 생략하면 오늘 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/intl_interest_rate \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
