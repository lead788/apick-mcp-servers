---
name: apick-bundle-lookup
description: "사업자·입찰·차량·주소·실거래가·증빙 진위·공시를 묶음 한 번 호출로 확인합니다. 구성원마다 성공·실패가 나뉘어 돌아옵니다. Use when the user asks for: 묶음조회, 일괄조회, 거래처확인, 실거래가, 공시. (APICK MCP: One-call bundles for vendor, vehicle, address, real estate and disclosure checks in Korea)"
---

# APICK Bundle Lookup

사업자·입찰·차량·주소·실거래가·증빙 진위·공시를 묶음 한 번 호출로 확인합니다. 구성원마다 성공·실패가 나뉘어 돌아옵니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-bundle-lookup https://apick.app/mcp/bundle-lookup \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `business_basic_bundle`, `company_bid_bundle`, `corporate_disclosure_bundle`, `doc_verify_bundle`, `address_geo_bundle`, `address_realestate_bundle` 외 2개.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `business_basic_bundle` — 사업자 기본 확인 묶음
- `company_bid_bundle` — 기업·입찰 확인 묶음
- `corporate_disclosure_bundle` — 공시·재무 묶음
- `doc_verify_bundle` — 증빙 문서 진위 묶음
- `address_geo_bundle` — 주소·좌표 정리 묶음
- `address_realestate_bundle` — 주소·실거래가 묶음
- `realestate_bundle` — 매매·전월세 실거래가 묶음
- `vehicle_identity_bundle` — 차량 공적 확인 묶음

## 입력과 호출 예시

### `business_basic_bundle` — 사업자 기본 확인 묶음

Vendor basics in one call: business status, e-commerce registration and debarment check. 사업자 상태·통신판매업 신고·부정당제재를 한 번에 확인합니다. 보낸 입력으로 조회할 수 있는 항목만 결과에 담기며, 구성원마다 성공·실패가 나뉘어 돌아옵니다. 성공한 조회가 있으면 묶음 요금을 한 번 과금하고, 전부 실패하면 과금하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `biz_no` | string | 선택 | 사업자등록번호 10자리입니다. 사업자정보·통신판매업 신고 조회에 씁니다. |
| `bizno` | string | 선택 | 사업자등록번호 10자리입니다(부정당제재 조회가 쓰는 이름). 세 조회를 모두 받으려면 biz_no와 함께 보냅니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/data_result_business_basic_bundle \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `company_bid_bundle` — 기업·입찰 확인 묶음

Company and public bid check in one call. 사업자 확인 3종과 입찰공고·낙찰 결과를 한 번에 조회합니다. 보낸 입력으로 조회할 수 있는 항목만 결과에 담기며, 구성원마다 성공·실패가 나뉘어 돌아옵니다. 성공한 조회가 있으면 묶음 요금을 한 번 과금하고, 전부 실패하면 과금하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `biz_no` | string | 선택 | 사업자등록번호 10자리입니다. 사업자정보·통신판매업 신고 조회에 씁니다. |
| `bizno` | string | 선택 | 사업자등록번호 10자리입니다(부정당제재 조회가 쓰는 이름). |
| `startDate` | string | 선택 | 입찰공고·낙찰 조회 시작 일시입니다(YYYYMMDD·YYYYMMDDHHMM). bidNtceNo가 없으면 endDate와 함께 필요합니다. |
| `endDate` | string | 선택 | 입찰공고·낙찰 조회 종료 일시입니다. 시작일과의 차이는 31일 이하입니다. |
| `bidNtceNo` | string | 선택 | 입찰공고번호입니다. 보내면 그 공고만 조회합니다. |
| `bizType` | string | 선택 | 업무구분입니다(물품·공사·용역·외자). 낙찰 조회에 쓰며 기본 용역입니다. |
| `indstrytyCd` | string | 선택 | 업종코드(숫자)입니다. 낙찰 조회에 씁니다. |
| `pageNo` | integer | 선택 | 페이지 번호입니다. 기본 1입니다. |
| `numOfRows` | integer | 선택 | 한 페이지 결과 수입니다. 기본 10입니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/data_result_company_bid_bundle \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `corporate_disclosure_bundle` — 공시·재무 묶음

Corporate disclosures, company profile and financial statements in one call. 공시 목록·기업 개황·재무제표를 한 번에 조회합니다. 보낸 입력으로 조회할 수 있는 항목만 결과에 담기며, 구성원마다 성공·실패가 나뉘어 돌아옵니다. 성공한 조회가 있으면 묶음 요금을 한 번 과금하고, 전부 실패하면 과금하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `corpCode` | string | 선택 | 고유번호 8자리입니다. 회사·재무제표 조회에는 필수입니다. |
| `bsnsYear` | string | 선택 | 사업연도 YYYY(2015년 이후)입니다. 재무제표 조회에 필요합니다. |
| `startDate` | string | 선택 | 공시 조회 시작일 YYYYMMDD입니다. |
| `endDate` | string | 선택 | 공시 조회 종료일 YYYYMMDD입니다. |
| `pblntfTy` | string | 선택 | 공시유형입니다(A 정기·B 주요사항 등). |
| `pageNo` | integer | 선택 | 페이지 번호입니다. 기본 1입니다. |
| `numOfRows` | integer | 선택 | 결과 수입니다. 기본 10입니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/data_result_corporate_disclosure_bundle \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `doc_verify_bundle` — 증빙 문서 진위 묶음

Verify registry documents and tax certificates in one call. 등기 발급확인번호와 납세증명서 진위를 한 번에 확인합니다. 보낸 입력으로 조회할 수 있는 항목만 결과에 담기며, 구성원마다 성공·실패가 나뉘어 돌아옵니다. 성공한 조회가 있으면 묶음 요금을 한 번 과금하고, 전부 실패하면 과금하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `issue_no` | string | 선택 | 발급확인번호 12자리입니다. 등기 문서 확인 조회에 씁니다. |
| `kind` | string | 선택 | 문서 종류입니다. 기본 realestate입니다. |
| `cert_no` | string | 선택 | 증명서 발급번호 14자리입니다. 납세증명서 확인 조회에 씁니다. |
| `txpr_no` | string | 선택 | 등록번호입니다(주민 앞 6자리 또는 사업자등록번호 10자리). 납세증명서 확인 조회에 씁니다. |
| `txpr_clsf` | string | 선택 | 납세자 구분(01 개인·02 사업자)입니다. 생략하면 자동 판정합니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/data_result_doc_verify_bundle \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `address_geo_bundle` — 주소·좌표 정리 묶음

Address standardisation, reverse geocoding and address comparison in one call. 주소 표준화·좌표→주소·두 주소 비교를 한 번에 처리합니다. 보낸 입력으로 조회할 수 있는 항목만 결과에 담기며, 구성원마다 성공·실패가 나뉘어 돌아옵니다. 성공한 조회가 있으면 묶음 요금을 한 번 과금하고, 전부 실패하면 과금하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `address` | string | 선택 | 주소(최대 200자)입니다. 주소 표준화 조회에 씁니다. |
| `pnu` | string | 선택 | 필지번호 19자리입니다. 표준화 조회에서 address보다 우선합니다. |
| `addrType` | string | 선택 | 주소 유형(auto·parcel·road)입니다. 기본 auto입니다. |
| `includeZipcode` | boolean | 선택 | 우편번호 포함 여부입니다. 기본 true입니다. |
| `x` | number | 선택 | 경도(-180~180)입니다. 좌표→주소 조회에 y와 함께 씁니다. |
| `y` | number | 선택 | 위도(-90~90)입니다. |
| `point` | string | 선택 | 경도,위도 문자열입니다. x·y 대신 쓸 수 있습니다. |
| `addressA` | string | 선택 | 주소 비교 조회의 첫 번째 주소(최대 200자)입니다. |
| `addressB` | string | 선택 | 주소 비교 조회의 두 번째 주소(최대 200자)입니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/data_result_address_geo_bundle \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `address_realestate_bundle` — 주소·실거래가 묶음

Address cleanup plus real estate trade and rent prices in one call. 주소 정리 3종과 매매·전월세 실거래가를 한 번에 조회합니다. 보낸 입력으로 조회할 수 있는 항목만 결과에 담기며, 구성원마다 성공·실패가 나뉘어 돌아옵니다. 성공한 조회가 있으면 묶음 요금을 한 번 과금하고, 전부 실패하면 과금하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `address` | string | 선택 | 주소(최대 200자)입니다. 주소 표준화 조회에 씁니다. |
| `pnu` | string | 선택 | 필지번호 19자리입니다. 표준화 조회에서 address보다 우선합니다. |
| `addrType` | string | 선택 | 주소 유형입니다. 기본 auto입니다. |
| `includeZipcode` | boolean | 선택 | 우편번호 포함 여부입니다. 기본 true입니다. |
| `x` | number | 선택 | 경도입니다. 좌표→주소 조회에 y와 함께 씁니다. |
| `y` | number | 선택 | 위도입니다. |
| `point` | string | 선택 | 경도,위도 문자열입니다. |
| `addressA` | string | 선택 | 주소 비교 조회의 첫 번째 주소입니다. |
| `addressB` | string | 선택 | 주소 비교 조회의 두 번째 주소입니다. |
| `lawdCd` | string | 선택 | 지역코드 5자리입니다. 실거래가 조회에 씁니다. 예: 11110 |
| `dealYmd` | string | 선택 | 계약년월 YYYYMM입니다. 실거래가 조회에 씁니다. |
| `propertyType` | string | 선택 | 부동산 유형(apt·sh·offi)입니다. 기본 apt입니다. |
| `pageNo` | integer | 선택 | 실거래가 조회 페이지 번호입니다. 기본 1입니다. |
| `numOfRows` | integer | 선택 | 실거래가 조회 결과 수입니다. 기본 10입니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/data_result_address_realestate_bundle \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `realestate_bundle` — 매매·전월세 실거래가 묶음

Real estate trade and rent prices for a district and month in one call. 지역·계약월의 매매와 전월세 실거래가를 한 번에 조회합니다. 보낸 입력으로 조회할 수 있는 항목만 결과에 담기며, 구성원마다 성공·실패가 나뉘어 돌아옵니다. 성공한 조회가 있으면 묶음 요금을 한 번 과금하고, 전부 실패하면 과금하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `lawdCd` | string | 선택 | 지역코드 5자리입니다. 예: 11110 |
| `dealYmd` | string | 선택 | 계약년월 YYYYMM입니다. 200601부터 이번 달까지 받습니다. |
| `propertyType` | string | 선택 | 부동산 유형입니다. 기본 apt입니다. |
| `pageNo` | integer | 선택 | 페이지 번호입니다. 기본 1입니다. |
| `numOfRows` | integer | 선택 | 한 페이지 결과 수입니다. 기본 10입니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/data_result_realestate_bundle \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `vehicle_identity_bundle` — 차량 공적 확인 묶음

Vehicle checks in one call: recall, unpaid toll and vehicle tax estimate. 리콜·하이패스 미납·자동차세 계산을 한 번에 조회합니다. 보낸 입력으로 조회할 수 있는 항목만 결과에 담기며, 구성원마다 성공·실패가 나뉘어 돌아옵니다. 성공한 조회가 있으면 묶음 요금을 한 번 과금하고, 전부 실패하면 과금하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `car_no` | string | 선택 | 차량번호입니다. 리콜·하이패스 미납 조회에 씁니다. 예: 12가3456 |
| `vin` | string | 선택 | 차대번호 17자입니다. 리콜 조회에 쓰며 car_no와 함께 보내지 않습니다. |
| `cc` | integer | 선택 | 배기량(cc, 50~10000)입니다. 자동차세 계산에 씁니다. |
| `car_age_years` | integer | 선택 | 차령(년, 0~40)입니다. 자동차세 계산에 씁니다. 생략하면 0으로 계산합니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/data_result_vehicle_identity_bundle \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
