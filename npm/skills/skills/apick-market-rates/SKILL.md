---
name: apick-market-rates
description: "환율, 국내외 대출·기준 금리, 금융지표(펀드·대출·퇴직연금·보험·공시·통계·기업 재무제표). Use when the user asks for: 환율, 금리, 금융지표, 펀드, 공시, 재무제표. (APICK MCP: Exchange rates, Korean and international interest rates, and financial indicators.)"
---

# APICK Market Rates

환율, 국내외 대출·기준 금리, 금융지표(펀드·대출·퇴직연금·보험·공시·통계·기업 재무제표).

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-market-rates https://apick.app/mcp/market-rates \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `exchange_rate`, `loan_interest_rate`, `intl_interest_rate`, `seomin_loan_products`, `fund_products`, `disclosure_info` 외 13개.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `exchange_rate` — 환율 조회(월평균·연평균·일별)
- `loan_interest_rate` — 대출금리 조회
- `intl_interest_rate` — 국제금리 조회
- `seomin_loan_products` — 서민금융상품 목록
- `fund_products` — 펀드상품 목록
- `disclosure_info` — 배당·증자 공시
- `stock_issuance` — 주식발행 공시
- `governance_disclosure` — 기업지배구조 공시
- `market_other_disclosure` — 기타 공시
- `retirement_pension_products` — 퇴직연금 상품 목록
- `variable_insurance_products` — 변액보험 상품 목록
- `market_statistics` — 금융투자 통계
- `derivative_statistics` — 파생상품 통계
- `trade_fx_rate` — 관세환율
- `rent_loan_rate` — 전세자금대출 금리
- `rent_loan_rate_by_segment` — 전세자금대출 고객 특성별 금리
- `u_loan_rate` — u-보금자리론 금리
- `mortgage_sales_by_region` — 보금자리론 지역별 판매실적
- `corp_financial_statements` — 기업 재무제표

## 입력과 호출 예시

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

### `seomin_loan_products` — 서민금융상품 목록

List loan products for low-income borrowers with limits, interest rates and terms. 서민금융 대출상품의 한도·금리·기간·상환방식·대상·제공기관을 조회합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `basYm` | string | 선택 | 기준 연월 YYYYMM (생략 시 기본값) |
| `financeCtgy` | string | 선택 | 금융 카테고리 코드 (생략 시 기본값) |
| `instCtg` | string | 선택 | 취급 기관 구분 코드 (생략 시 기본값) |
| `ofrInstNm` | string | 선택 | 제공 기관명 (생략 시 기본값) |
| `pageNo` | string | 선택 | 페이지 번호 (1 이상의 정수) (생략 시 기본값) |
| `numOfRows` | string | 선택 | 페이지당 행 수 (1 이상의 정수) (생략 시 기본값) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/seomin_loan_products \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `fund_products` — 펀드상품 목록

List Korean fund products with codes, categories and inception dates. 펀드상품의 기준일·단축코드·펀드명·분류·설정일·상품구분을 조회합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `basDt` | string | 선택 | 기준일 YYYYMMDD (생략 시 기본값) |
| `fndNm` | string | 선택 | 펀드·상품명 (생략 시 기본값) |
| `srtnCd` | string | 선택 | 단축코드 (생략 시 기본값) |
| `pageNo` | string | 선택 | 페이지 번호 (1 이상의 정수) (생략 시 기본값) |
| `numOfRows` | string | 선택 | 페이지당 행 수 (1 이상의 정수) (생략 시 기본값) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/fund_products \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `disclosure_info` — 배당·증자 공시

Look up corporate dividend and capital increase disclosures. 기업의 배당·증자 관련 공시 내역을 조회합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `basDt` | string | 선택 | 기준일 YYYYMMDD (생략 시 기본값) |
| `crno` | string | 선택 | 법인등록번호 13자리 숫자 (생략 시 기본값) |
| `corpName` | string | 선택 | 회사명 (생략 시 기본값) |
| `pageNo` | string | 선택 | 페이지 번호 (1 이상의 정수) (생략 시 기본값) |
| `numOfRows` | string | 선택 | 페이지당 행 수 (1 이상의 정수) (생략 시 기본값) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/disclosure_info \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `stock_issuance` — 주식발행 공시

Look up corporate stock issuance disclosures. 주식 발행 관련 공시 내역을 조회합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `basDt` | string | 선택 | 기준일 YYYYMMDD (생략 시 기본값) |
| `crno` | string | 선택 | 법인등록번호 13자리 숫자 (생략 시 기본값) |
| `corpName` | string | 선택 | 회사명 (생략 시 기본값) |
| `pageNo` | string | 선택 | 페이지 번호 (1 이상의 정수) (생략 시 기본값) |
| `numOfRows` | string | 선택 | 페이지당 행 수 (1 이상의 정수) (생략 시 기본값) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/stock_issuance \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `governance_disclosure` — 기업지배구조 공시

Look up corporate governance disclosures such as executive pay, shareholder meetings and unregistered executives. 기업지배구조 공시(개인별 보수·주주총회·미등록 집행 내역)를 조회합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `basDt` | string | 선택 | 기준일 YYYYMMDD (생략 시 기본값) |
| `crno` | string | 선택 | 법인등록번호 13자리 숫자 (생략 시 기본값) |
| `corpName` | string | 선택 | 회사명 (생략 시 기본값) |
| `pageNo` | string | 선택 | 페이지 번호 (1 이상의 정수) (생략 시 기본값) |
| `numOfRows` | string | 선택 | 페이지당 행 수 (1 이상의 정수) (생략 시 기본값) |
| `operation` | string | 선택 | 조회 구분: getCGIdvpnPayInfo / getCGSmamInfo / getCGUnregExutInfo (생략 시 기본 조회) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/governance_disclosure \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

나머지 도구의 입력은 `tools/list` 와 연동 가이드를 참고하세요.

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
