---
name: apick-building-register
description: "주소·지번으로 건축물대장(표제부·층별·전유부 등)을 조회하고, 건물·호실이 주거용인지(근린생활시설·오피스텔 여부) 판정합니다. 건축물대장 등본·초본과 토지(임야)대장 등본(PDF)도 이용자 인증 없이 발급합니다. Use when the user asks for: 건축물대장, 표제부, 전유부, 건물정보, 근생빌라, 건물용도, 건축물대장등본, 위반건축물, 건축물대장초본, 토지대장, 임야대장. (APICK MCP: Korean building register lookup by address or parcel)"
---

# APICK Building Register

주소·지번으로 건축물대장(표제부·층별·전유부 등)을 조회하고, 건물·호실이 주거용인지(근린생활시설·오피스텔 여부) 판정합니다. 건축물대장 등본·초본과 토지(임야)대장 등본(PDF)도 이용자 인증 없이 발급합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-building-register https://apick.app/mcp/building-register \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `bldrgst`, `building_use_check`, `building_age_check`, `req_building_register`, `get_building_register`, `req_building_register_cho` 외 3개.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `bldrgst` — 건축물대장 조회
- `building_use_check` — 건물 용도 확인(주거용·근생 여부)
- `building_age_check` — 건물 노후 여부 확인(사용승인 경과 연수)
- `req_building_register` — 건축물대장 등본 발급 접수
- `get_building_register` — 건축물대장 등본 발급 결과
- `req_building_register_cho` — 건축물대장 초본 발급 접수
- `get_building_register_cho` — 건축물대장 초본 발급 결과
- `req_land_register` — 토지(임야)대장 등본 발급 접수
- `get_land_register` — 토지(임야)대장 등본 발급 결과

## 입력과 호출 예시

### `bldrgst` — 건축물대장 조회

Look up a Korean building register by parcel number or lot address. PNU 또는 시군구·법정동·번지로 표제부·총괄표제부·기본개요·층별개요·전유부·전유공용면적·주택가격·오수정화시설·부속지번·지역지구구역을 조회합니다. PNU(19자리) 또는 sigunguCd·bjdongCd 중 하나가 필요합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `pnu` | string | 선택 | 필지고유번호 19자리. 주면 번지 항목은 무시합니다. |
| `sigunguCd` | string | 선택 | 시군구코드 5자리 (pnu 가 없을 때) |
| `bjdongCd` | string | 선택 | 법정동코드 5자리 (pnu 가 없을 때) |
| `platGbCd` | string | 선택 | 0 대지(기본), 1 산. 대지·산·임야 표기도 받습니다. |
| `bun` | string | 선택 | 본번. 숫자만 보내면 4자리로 채웁니다. |
| `ji` | string | 선택 | 부번 (기본 0000) |
| `type` | string | 선택 | 대장 종류 (기본 title) |
| `startDate` | string | 선택 | 대장 생성일 범위 시작. title·recap 전용. 2024 / 2024-06 / 20240101 |
| `endDate` | string | 선택 | 대장 생성일 범위 끝. title·recap 전용. 연·월만 보내면 그 달 마지막 날로 맞춥니다. |
| `dongNm` | string | 선택 | 동 이름. floor·expos·area·price 전용 |
| `hoNm` | string | 선택 | 호 이름. floor·expos·area·price 전용 |
| `flrNo` | integer | 선택 | 층 번호. area 전용. 지하는 음수 |
| `pageNo` | integer | 선택 | 쪽 번호 (기본 1) |
| `numOfRows` | integer | 선택 | 한 쪽 건수 (기본 20, 최대 100) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/bldrgst \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `building_use_check` — 건물 용도 확인(주거용·근생 여부)

Check from the Korean building register whether a building or unit is residential (house/apartment) or a neighborhood facility/officetel. 건축물대장의 주용도로 주거용(단독·공동주택)인지, 근린생활시설(근생)·오피스텔인지 판정합니다. 전세 계약·대출 심사 전에 '근생빌라'를 가려낼 때 씁니다. 동·호를 주면 그 호실의 전유 용도로, 주지 않으면 건물(동)별 주용도로 판정합니다. 주거용이 아니어도(근생·오피스텔) 조회가 정상으로 끝났으므로 과금됩니다. 대장을 찾지 못했거나 용도가 비어 있으면 과금되지 않습니다. 한 필지에 주거동과 상가동이 함께 있는데 동을 지정하지 않으면 판정하지 않고(과금 없음) 지정할 수 있는 동 이름을 알려 줍니다. 보일러실·기계실 같은 부속건축물은 판정에서 뺍니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `pnu` | string | 선택 | 필지고유번호 19자리. 없으면 시군구·법정동·본번으로 보냅니다. |
| `sigunguCd` | string | 선택 | 시군구 코드 5자리(PNU 대신 쓸 때) |
| `bjdongCd` | string | 선택 | 법정동 코드 5자리(PNU 대신 쓸 때) |
| `bun` | string | 선택 | 본번(PNU 대신 쓸 때) |
| `ji` | string | 선택 | 부번. 없으면 0 |
| `dongNm` | string | 선택 | 동 이름. 예: 101동. 주거동·상가동이 함께 있는 단지는 동을 지정해야 판정합니다. 호실 판정 때도 씁니다. |
| `hoNm` | string | 선택 | 호 이름. 예: 301호. 주면 그 호실의 전유 용도로 판정합니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/building_use_check \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `building_age_check` — 건물 노후 여부 확인(사용승인 경과 연수)

Check from the Korean building register whether a building is older than a given number of years since use approval (default 30). 건축물대장의 사용승인일로 건물이 기준 연수(기본 30년, years 로 바꿀 수 있음) 이상 지났는지 판정하고 경과 연수와 구조를 알려 줍니다. 매수·담보·보험 심사와 노후 건물 선별에 씁니다. 기준 연수 미만이어도(answer=아니오) 판정이 정상으로 끝났으므로 과금됩니다. 대장을 찾지 못했거나 사용승인일이 비어 있으면 과금되지 않습니다. 동이 여러 개인데 동마다 결과가 다르면 판정하지 않고(과금 없음) 지정할 수 있는 동 이름을 알려 줍니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `pnu` | string | 선택 | 필지고유번호 19자리. 없으면 시군구·법정동·본번으로 보냅니다. |
| `sigunguCd` | string | 선택 | 시군구 코드 5자리(PNU 대신 쓸 때) |
| `bjdongCd` | string | 선택 | 법정동 코드 5자리(PNU 대신 쓸 때) |
| `bun` | string | 선택 | 본번(PNU 대신 쓸 때) |
| `ji` | string | 선택 | 부번. 없으면 0 |
| `dongNm` | string | 선택 | 동 이름. 예: 101동. 동별 결과가 다를 때 지정합니다. |
| `years` | integer | 선택 | 기준 연수(1~100). 없으면 30 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/building_age_check \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `req_building_register` — 건축물대장 등본 발급 접수

건축물대장 등본 발급을 접수합니다. 건물 소유자·면적·용도·사용승인일과 위반건축물 표기 여부를 등본 원문으로 확인할 때 씁니다. 이용자 본인인증 없이 발급 대상 주소로만 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. 접수 과금이 발생하므로 주소와 대장 구분을 사용자에게 확인한 뒤 호출하세요. 응답의 transactionId 를 저장하고, 문서가 준비되는 1~2분 뒤 get_building_register에 전달하세요. 같은 건물을 반복 접수하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `address` | string | 필수 | 건물 소재지. 시도·시군구를 뺀 도로명과 건물번호(본번). 예: 세종대로 110 |
| `ledgerSe` | string | 필수 | 대장 구분. 일반(단독주택·다가구) 또는 집합(아파트·연립·다세대·오피스텔) |
| `kind` | string | 선택 | 대장 종류(대장 구분이 일반일 때). 총괄·일반·다가구 |
| `part` | string | 선택 | 대장 종류(대장 구분이 집합일 때). 총괄·표제부·전유부·임대형기숙사 |
| `addrSe` | string | 선택 | 주소 구분. 01 도로명(기본), 02 지번 |
| `ground` | string | 선택 | 건축물 구분 (생략 시 지상) |
| `bubun` | string | 선택 | 부번 (숫자만, 없으면 0 또는 생략) |
| `dngNm` | string | 선택 | 동명 (집합 건물 전유부 발급 시). 예: 101동 |
| `hoNm` | string | 선택 | 호명 (집합 건물 전유부 발급 시). 예: 1001호 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_building_register \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"address":"<address>","ledgerSe":"<ledgerSe>"}'
```

### `get_building_register` — 건축물대장 등본 발급 결과

req_building_register의 transactionId 로 건축물대장 등본 발급 결과를 조회합니다. COLLECTING 이면 문서를 준비 중이니 잠시 뒤 같은 ID 로 다시 조회하세요(5초→10초→20초→30초 간격). 최초 결과 반환 시 과금되며 유효기간 내 재조회는 무료입니다. resultAvailable 과 status, errorCode 를 확인하세요. 결과는 result.buildingRegisterDoc 에 있으며 문서확인번호·발급일자·소유자정보와 발급문서(PDF base64)가 담깁니다. resultExpiresAt 이후에는 RESULT_EXPIRED 가 반환되어 새로 접수해야 합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 동일 상품의 req_building_register 응답에서 받은 transactionId (소문자 16진수 32자리) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_building_register \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"transactionId":"<transactionId>"}'
```

### `req_building_register_cho` — 건축물대장 초본 발급 접수

건축물대장 초본 발급을 접수합니다. 이용자 본인인증 없이 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. 접수 과금이 발생하므로 입력값을 사용자에게 확인한 뒤 호출하세요. 응답의 transactionId 를 저장하고 1~2분 뒤 get_building_register_cho에 전달하세요. 같은 대상을 반복 접수하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `address` | string | 필수 | 건물 소재지. 시도·시군구를 뺀 도로명과 건물번호(본번). 예: 세종대로 110 |
| `addrSe` | string | 선택 | 주소 구분. 01 도로명, 02 지번. 기본 도로명 |
| `ground` | string | 선택 | 건축물 구분. 지상(0)·지하(1)·공중(2). 기본 지상 |
| `bubun` | string | 선택 | 부번. 없으면 0 |
| `dngNo` | string | 선택 | 동 코드(동 목록 조회 결과). 예: 01 |
| `dngNm` | string | 선택 | 동명. 예: 101동 |
| `hoNm` | string | 선택 | 호명. 예: 1001호 |
| `ledgerSe` | string | 필수 | 대장 구분. 일반(단독주택·다가구) 또는 집합(아파트·연립·다세대·오피스텔) |
| `kind` | string | 선택 | 대장 종류(대장 구분이 일반일 때). 총괄·일반·다가구 |
| `part` | string | 선택 | 대장 종류(대장 구분이 집합일 때). 총괄·표제부·전유부·임대형기숙사 |
| `receive` | string | 선택 | 수령방법. 예: 0533/온라인발급(본인출력) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_building_register_cho \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"address":"<address>","ledgerSe":"<ledgerSe>"}'
```

### `get_building_register_cho` — 건축물대장 초본 발급 결과

req_building_register_cho의 transactionId로 건축물대장 초본 발급 결과를 조회합니다. COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 최초 결과 반환 시 과금되며 유효기간 내 재조회는 무료입니다. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새로 접수해야 합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 동일 상품의 req_building_register_cho 응답에서 받은 transactionId (소문자 16진수 32자리) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_building_register_cho \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"transactionId":"<transactionId>"}'
```

### `req_land_register` — 토지(임야)대장 등본 발급 접수

토지(임야)대장 등본 발급을 접수합니다. 이용자 본인인증 없이 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. 접수 과금이 발생하므로 입력값을 사용자에게 확인한 뒤 호출하세요. 응답의 transactionId 를 저장하고 1~2분 뒤 get_land_register에 전달하세요. 같은 대상을 반복 접수하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `address` | string | 필수 | 토지 소재지 주소. 예: 서울특별시 구로구 구로동 1-1 |
| `bungi` | string | 선택 | 지번(본번-부번). 생략하면 주소검색 결과의 지번을 쓴다. 예: 1-1 |
| `san` | string | 선택 | 대지 여부. '1' 이면 산(임야), 기본 0 |
| `ledger` | string | 선택 | 대장 구분. 토지 또는 임야. 기본 토지 |
| `zipcode` | string | 선택 | 우편번호 5자리. 생략 가능 |
| `admdstCd` | string | 선택 | 법정동코드. 주소검색 결과값이 있으면 넘긴다 |
| `lctnCd` | string | 선택 | 위치코드. 주소검색 결과값이 있으면 넘긴다 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_land_register \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"address":"<address>"}'
```

나머지 도구의 입력은 `tools/list` 와 연동 가이드를 참고하세요.

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
