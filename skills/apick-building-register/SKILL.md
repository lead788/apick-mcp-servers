---
name: apick-building-register
description: "주소·지번으로 건축물대장(표제부·층별·전유부 등)을 조회하고, 건물 용도·노후·전유면적·지역지구·내진설계·소유자 일치를 예/아니오로 판정합니다. 건축물대장 등본·초본, 토지(임야)대장 등본, 지적도·임야도 등본(PDF)도 이용자 인증 없이 발급합니다. Use when the user asks for: 건축물대장, 표제부, 전유부, 건물정보, 근생빌라, 건물용도, 건축물대장등본, 위반건축물, 건축물대장초본, 토지대장, 임야대장, 지적도, 임야도, 전용면적, 내진설계, 지역지구, 건물소유자. (APICK MCP: Korean building register lookup by address or parcel)"
---

# APICK Building Register

주소·지번으로 건축물대장(표제부·층별·전유부 등)을 조회하고, 건물 용도·노후·전유면적·지역지구·내진설계·소유자 일치를 예/아니오로 판정합니다. 건축물대장 등본·초본, 토지(임야)대장 등본, 지적도·임야도 등본(PDF)도 이용자 인증 없이 발급합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-building-register https://apick.app/mcp/building-register \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `bldrgst`, `building_use_check`, `building_age_check`, `building_area_check`, `land_zoning_check`, `building_seismic_check` 외 15개.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `bldrgst` — 건축물대장 조회
- `building_use_check` — 건물 용도 확인(주거용·근생 여부)
- `building_age_check` — 건물 노후 여부 확인(사용승인 경과 연수)
- `building_area_check` — 건물 전유면적 확인(기준 면적 이상 여부)
- `land_zoning_check` — 지역지구 지정 확인(용도지역·지구·구역)
- `building_seismic_check` — 건물 내진설계 적용 확인
- `building_parking_elevator_check` — 건물 주차·승강기 확인
- `building_profile_autofill` — 매물 정보 자동완성
- `pkg_realestate_total_check` — 부동산 통합 조회 패키지
- `req_building_register` — 건축물대장 등본 발급 접수
- `get_building_register` — 건축물대장 등본 발급 결과
- `req_building_register_cho` — 건축물대장 초본 발급 접수
- `get_building_register_cho` — 건축물대장 초본 발급 결과
- `req_building_owner_match` — 건축물 소유자 일치 확인 접수
- `get_building_owner_match` — 건축물 소유자 일치 확인 결과
- `req_land_register` — 토지(임야)대장 등본 발급 접수
- `get_land_register` — 토지(임야)대장 등본 발급 결과
- `req_cadastral_map` — 지적도 등본 발급 접수
- `get_cadastral_map` — 지적도 등본 발급 결과
- `req_forest_map` — 임야도 등본 발급 접수
- `get_forest_map` — 임야도 등본 발급 결과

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

### `building_area_check` — 건물 전유면적 확인(기준 면적 이상 여부)

Check from the Korean building register whether a building or unit's exclusive area meets a threshold (default 60 square meters). 건축물대장 전유공용면적에서 전유면적·공용면적을 합산해 ㎡와 평으로 알려 주고, 기준 면적(기본 60㎡, min_area 로 변경) 이상인지 예/아니오로 판정합니다. 기준 면적 미만이어도(아니오) 조회가 정상으로 끝났으므로 과금됩니다. 전유공용면적 행이 없거나 면적이 비어 있으면 판정하지 않고 과금되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `pnu` | string | 선택 | 필지고유번호 19자리. 없으면 시군구·법정동·본번으로 보냅니다. |
| `sigunguCd` | string | 선택 | 시군구 코드 5자리(PNU 대신 쓸 때) |
| `bjdongCd` | string | 선택 | 법정동 코드 5자리(PNU 대신 쓸 때) |
| `bun` | string | 선택 | 본번(PNU 대신 쓸 때) |
| `ji` | string | 선택 | 부번. 없으면 0 |
| `dongNm` | string | 선택 | 동 이름. 예: 101동 |
| `hoNm` | string | 선택 | 호 이름. 예: 301호 |
| `min_area` | number | 선택 | 비교할 기준 전유면적(㎡, 1~10000). 없으면 60 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/building_area_check \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `land_zoning_check` — 지역지구 지정 확인(용도지역·지구·구역)

Check from the Korean building register whether a land parcel has any designated zoning district or zone. 건축물대장 지역지구 정보로 해당 필지에 지정된 지구·구역의 명칭과 구분을 확인합니다. 토지 매입·개발·건축 전에 규제 여부를 빠르게 볼 때 씁니다. 지정이 없어도(아니오) 조회가 정상으로 끝났으므로 과금됩니다. 건축물대장을 찾지 못했거나 조회에 실패하면 과금되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `pnu` | string | 선택 | 필지고유번호 19자리. 없으면 시군구·법정동·본번으로 보냅니다. |
| `sigunguCd` | string | 선택 | 시군구 코드 5자리(PNU 대신 쓸 때) |
| `bjdongCd` | string | 선택 | 법정동 코드 5자리(PNU 대신 쓸 때) |
| `bun` | string | 선택 | 본번(PNU 대신 쓸 때) |
| `ji` | string | 선택 | 부번. 없으면 0 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/land_zoning_check \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `building_seismic_check` — 건물 내진설계 적용 확인

Check from the Korean building register whether a building is recorded as having seismic design applied. 건축물대장 표제부의 내진설계 적용 여부로 내진설계가 적용된 건물인지 예/아니오로 판정합니다. 건물 매수·보험·임대 심사에 씁니다. 내진설계 미적용이어도(아니오) 조회가 정상으로 끝났으므로 과금됩니다. 대장에 내진설계 적용 여부가 비어 있거나 대장을 찾지 못하면 과금되지 않습니다. 동마다 결과가 다르면 판정하지 않고(과금 없음) 지정할 수 있는 동 이름을 알려 줍니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `pnu` | string | 선택 | 필지고유번호 19자리. 없으면 시군구·법정동·본번으로 보냅니다. |
| `sigunguCd` | string | 선택 | 시군구 코드 5자리(PNU 대신 쓸 때) |
| `bjdongCd` | string | 선택 | 법정동 코드 5자리(PNU 대신 쓸 때) |
| `bun` | string | 선택 | 본번(PNU 대신 쓸 때) |
| `ji` | string | 선택 | 부번. 없으면 0 |
| `dongNm` | string | 선택 | 동 이름. 예: 101동. 동별 결과가 다를 때 지정합니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/building_seismic_check \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `building_parking_elevator_check` — 건물 주차·승강기 확인

Check from the Korean building register whether a building has both parking and elevators. 건축물대장 표제부의 주차 대수(옥내·옥외 자주식/기계식)와 승강기 대수(승용·비상용)로 주차장·승강기 유무를 예/아니오로 판정합니다. 전세·매매 전 생활 편의 시설 확인에 씁니다. 주차장이나 승강기가 없어도(아니오) 조회가 정상으로 끝났으므로 과금됩니다. 대장에 주차·승강기 대수가 모두 비어 있거나 대장을 찾지 못하면 과금되지 않습니다. 동마다 결과가 다르면 판정하지 않고(과금 없음) 지정할 수 있는 동 이름을 알려 줍니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `pnu` | string | 선택 | 필지고유번호 19자리. 없으면 시군구·법정동·본번으로 보냅니다. |
| `sigunguCd` | string | 선택 | 시군구 코드 5자리(PNU 대신 쓸 때) |
| `bjdongCd` | string | 선택 | 법정동 코드 5자리(PNU 대신 쓸 때) |
| `bun` | string | 선택 | 본번(PNU 대신 쓸 때) |
| `ji` | string | 선택 | 부번. 없으면 0 |
| `dongNm` | string | 선택 | 동 이름. 예: 101동. 동별 결과가 다를 때 지정합니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/building_parking_elevator_check \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `building_profile_autofill` — 매물 정보 자동완성

Auto-fill Korean building listing fields (floors, households, parking, elevators, structure, approval date) from the building register in one call. PNU 하나로 건축물대장 표제부와 기본개요를 조회해 매물 등록에 필요한 층수·세대·가구수·주차·승강기·구조·사용승인일을 한 묶음으로 채워 줍니다. 부속건축물은 빼고 동별로 정리합니다. 표제부 또는 기본개요 중 하나라도 읽히면 과금되고, 둘 다 읽히지 않으면 과금되지 않습니다. 기본개요 조회를 두 번 부르지 않습니다. 표제부와 기본개요를 각각 한 번씩만 조회합니다. 동이 여럿이면 전체 동을 detail.buildings 에 담아 돌려줍니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `pnu` | string | 선택 | 필지고유번호 19자리. 없으면 시군구·법정동·본번으로 보냅니다. |
| `sigunguCd` | string | 선택 | 시군구 코드 5자리(PNU 대신 쓸 때) |
| `bjdongCd` | string | 선택 | 법정동 코드 5자리(PNU 대신 쓸 때) |
| `bun` | string | 선택 | 본번(PNU 대신 쓸 때) |
| `ji` | string | 선택 | 부번. 없으면 0 |
| `dongNm` | string | 선택 | 동 이름. 예: 101동. 한 동만 채울 때 지정합니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/building_profile_autofill \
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
