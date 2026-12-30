---
name: apick-real-estate-price
description: "아파트·주택 실거래가와 전월세, 공시지가·공시가격 추이, 상가 기준시가, 건축물 지방세 시가표준액, 토지 정보를 조회합니다. Use when the user asks for: 실거래가, 전월세, 공시지가, 공시가격, 시가표준액, 지방세, 토지정보. (APICK MCP: Korean real estate trade and rent prices, official land and property price history)"
---

# APICK Real Estate Price

아파트·주택 실거래가와 전월세, 공시지가·공시가격 추이, 상가 기준시가, 건축물 지방세 시가표준액, 토지 정보를 조회합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-real-estate-price https://apick.app/mcp/real-estate-price \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `land_rt_price`, `rtms_trade`, `rtms_rent`, `public_price`, `std_price_commercial`, `building_std_value` 외 6개.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `land_rt_price` — 부동산 실거래가 조회
- `rtms_trade` — 매매 시장 분석
- `rtms_rent` — 전월세 시장 분석
- `public_price` — 공시가격 추이 분석
- `std_price_commercial` — 상가·오피스텔 기준시가
- `building_std_value` — 건축물 시가표준액 조회
- `house_market_value` — 주택 시가인정액 조회
- `property_trade_cases` — 부동산 거래사례 조회
- `land_info` — 토지 종합 분석
- `lease_safety_check` — 전세·임대차 안전 점검
- `jeonse_ratio_check` — 전세가율 확인
- `apt_price_trend` — 아파트 시세 추이

## 입력과 호출 예시

### `land_rt_price` — 부동산 실거래가 조회

Look up real estate transaction price records in Korea by region, property type, and year. 시/도·시/군/구, 부동산 유형, 년도를 지정해 부동산 실거래 이력을 조회합니다. addr1 값이 잘못되면 응답의 options 필드로 선택 가능한 지역 목록을 안내합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `addr1` | string | 필수 | 도/광역시/특별시 정식 명칭 (예: 서울특별시, 경기도, 부산광역시) |
| `addr2` | string | 필수 | 시/군/구 (예: 금천구) |
| `type` | string | 필수 | 유형 코드 A~H 중 하나. A:아파트, B:연립/다세대, C:단독/다가구, D:오피스텔, E:분양/입주권, F:상업/업무용, G:토지, H:공장/창고등 |
| `year` | string | 필수 | 조회 년도 (1950 ~ 현재 년도, 예: 2025) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/land_rt_price \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"addr1":"<addr1>","addr2":"<addr2>","type":"<type>","year":"<year>"}'
```

### `rtms_trade` — 매매 시장 분석

Analyze Korean apartment sale transactions into per-complex and per-area price statistics, direct-deal and cancellation shares, and price outliers. 지역·월별 매매 실거래를 단지·면적대·가격대·층별로 집계해 ㎡당 중위가, 거래량, 직거래·해제 비중, 시세 이탈 거래를 분석합니다. 응답은 summary·distribution·complexes·anomalies·insights 이며 거래 원문 목록은 제공하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `lawdCd` | string | 필수 | 지역코드 (법정동코드 앞 5자리, 예: 11110) |
| `dealYmd` | string | 필수 | 계약년월 (YYYYMM, 예: 202601) |
| `propertyType` | string | 선택 | 부동산 유형 (기본 apt) |
| `pageNo` | integer | 선택 | 페이지 번호 (기본 1) |
| `numOfRows` | integer | 선택 | 페이지당 결과 수 (기본 10, 최대 1000) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/rtms_trade \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"lawdCd":"<lawdCd>","dealYmd":"<dealYmd>"}'
```

### `rtms_rent` — 전월세 시장 분석

Analyze Korean rent transactions into jeonse share, deposit and monthly-rent bands, annual-rent-to-deposit ratio, renewal share, and jeonse ratio against same-complex sale prices. 지역·월별 전월세 실거래를 집계해 전세 비중, 보증금·월세 분포, 보증금 대비 연월세 비율, 갱신 계약 비중을 분석하고 같은 단지 매매가로 전세가율을 계산합니다. 응답은 summary·distribution·complexes·jeonse_ratio·insights 입니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `lawdCd` | string | 필수 | 지역코드 (법정동코드 앞 5자리, 예: 11110) |
| `dealYmd` | string | 필수 | 계약년월 (YYYYMM, 예: 202601) |
| `propertyType` | string | 선택 | 부동산 유형 (기본 apt) |
| `pageNo` | integer | 선택 | 페이지 번호 (기본 1) |
| `numOfRows` | integer | 선택 | 페이지당 결과 수 (기본 10, 최대 1000) |
| `includeTrade` | boolean | 선택 | 같은 단지 매매가와 비교한 전세가율(jeonse_ratio) 포함 여부 (기본 true) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/rtms_rent \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"lawdCd":"<lawdCd>","dealYmd":"<dealYmd>"}'
```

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

### `std_price_commercial` — 상가·오피스텔 기준시가

Look up the official standard price of a commercial building unit or officetel in Korea by address. 주소(지번·도로명) 또는 법정동코드+번지로 기준시가(㎡당 고시가격)·전용면적·호별 기준시가·고시일자를 조회합니다. unit_no(호실 번호)를 함께 보내면 해당 호실만, 없으면 최대 50건 목록을 돌려주며, 고시되지 않은 지역은 count 0으로 응답합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `address` | string | 선택 | 지번 또는 도로명 주소 (예: 서울특별시 동대문구 장안동 123) — dong·ji를 주지 않으면 필수 |
| `dong` | string | 선택 | 법정동코드 10자리. address 대신 ji와 함께 직접 보낼 수 있습니다. |
| `ji` | string | 선택 | 번지 (예: 431). address 대신 dong과 함께 직접 보낼 수 있습니다. |
| `ho` | string | 선택 | 지번의 호(부번지). 건물을 특정할 때 씁니다. |
| `unit_no` | string | 선택 | 호실 번호 (예: 101). 보내면 해당 호실만 돌려줍니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/std_price_commercial \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"address":"<address>"}'
```

### `building_std_value` — 건축물 시가표준액 조회

Look up the local-tax standard market price of a building unit (officetel, commercial unit, office) in Korea by address or PNU. 주소 또는 PNU(19자리)로 기준연도별 건축물 시가표준액과 연면적을 조회합니다. value_status가 confirmed이면 고시된 금액, calculated이면 빠진 줄을 같은 건물의 고시된 금액으로 계산한 것, provisional이면 고시 전 열람 금액, partial이면 둘이 섞인 것, unchecked이면 빠진 줄이 있는지 확인하지 못한 것, yearly_list이면 서울 지난 연도의 공개 금액입니다. 줄마다 original_std_value(원래 금액)와 calculated_std_value(계산된 금액, 없으면 null)를 나눠 돌려주고, 고시된 금액에는 가감산율이 이미 들어 있어 층별 감산을 다시 적용하면 안 됩니다. 한 호실이 여러 줄이면 줄별 금액과 합계를 돌려주며, 자료가 없으면 오류 대신 found=false와 "자료 없음"을 돌려주고 결과가 없는 경우도 정상 검색으로 과금합니다(입력 오류만 무과금). land_area(대지권 ㎡)를 보내면 개별공시지가 기준 토지분과 합계도 계산합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `address` | string | 선택 | 도로명 또는 지번 주소 (pnu를 주지 않으면 필수) |
| `pnu` | string | 선택 | 필지번호 19자리 (address 대신 사용) |
| `dong` | string | 선택 | 건물 동 또는 층 (예: 101동, A동, 7층, 8001) |
| `ho` | string | 선택 | 호수 (예: 1401, B-87호, 지하101호) |
| `year` | integer | 선택 | 기준연도 4자리 (기본 올해) |
| `land_area` | number | 선택 | 대지권 면적 ㎡. 주면 토지분 시가표준액과 합계를 함께 계산합니다. |
| `page` | integer | 선택 | items 쪽 번호 (기본 1) |
| `page_size` | integer | 선택 | 한 쪽의 items 수 1~5000 (기본 200). 합계는 늘 전체 기준입니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/building_std_value \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"address":"<address>"}'
```

### `house_market_value` — 주택 시가인정액 조회

Look up the recognized market value of a Korean house unit by address or PNU and base date. 주소 또는 PNU(19자리)와 기준일자(취득일자)로 시가인정액을 조회합니다. 취득물건(소재지·전용면적·공동주택가격·고시일자)과 평가기간 내 당해·유사물건, 평가기간 외 내역을 구분해 돌려주며, 공동주택은 시가인정액 대신 유사 요건에 맞는 매매 거래를 참고 자료로 돌려줄 수 있고 이때 basis=trade_cases 이며, 자료가 없으면 오류 대신 found=false와 "자료 없음"을 돌려주고 과금하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `address` | string | 선택 | 도로명 또는 지번 주소 (pnu를 주지 않으면 필수). 끝에 동·호를 붙여 보낼 수 있습니다. |
| `pnu` | string | 선택 | 필지번호 19자리 (address 대신 사용) |
| `dong` | string | 선택 | 건물 동 (예: 101동 또는 101) |
| `ho` | string | 선택 | 호수 (예: 101호 또는 101) |
| `base_date` | string | 필수 | 기준일자(취득일자) YYYY-MM-DD |
| `area_within_5pct` | string | 선택 | 전용면적 5% 이내만 검색 (기본 true) |
| `price_within_5pct` | string | 선택 | 공동주택가격 5% 이내만 검색 (기본 true) |
| `outside_period` | string | 선택 | 평가기간 외 개별 조회 (기본 false) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/house_market_value \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"base_date":"<base_date>","address":"<address>"}'
```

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

나머지 도구의 입력은 `tools/list` 와 연동 가이드를 참고하세요.

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
