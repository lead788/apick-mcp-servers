---
name: apick-public-bidding
description: "공공 입찰 공고와 낙찰 결과를 검색합니다. Use when the user asks for: 입찰공고, 낙찰, 조달, 공공입찰. (APICK MCP: Korean public procurement bid notices and award results)"
---

# APICK Public Bidding

공공 입찰 공고와 낙찰 결과를 검색합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-public-bidding https://apick.app/mcp/public-bidding \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `bid_notice`, `bid_award`, `bid_contract_lookup`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `bid_notice` — 입찰 기회 분석
- `bid_award` — 낙찰 경쟁 분석
- `bid_contract_lookup` — 조달청 계약 현황 조회

## 입력과 호출 예시

### `bid_notice` — 입찰 기회 분석

Analyze Korean public-sector bid notices: budget bands, agencies, industries, closing urgency and largest opportunities. 공공기관 입찰공고를 모아 예산구간·발주기관·업종 분포, 마감 임박 공고, 규모 상위 공고를 분석합니다. 응답은 summary·distribution·deadlines·largest·insights 이며 공고 원문 목록은 제공하지 않습니다. bizType 을 생략하면 용역 공고를 분석합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `bizType` | string | 선택 | 업무구분 (물품·공사·용역·외자, 기본 용역) |
| `startDate` | string | 선택 | 조회 시작일 (YYYYMMDD 또는 YYYYMMDDHHMM) |
| `endDate` | string | 선택 | 조회 종료일 (YYYYMMDD 또는 YYYYMMDDHHMM) |
| `bidNtceNo` | string | 선택 | 입찰공고번호 (지정 시 공고번호로 조회) |
| `indstrytyCd` | string | 선택 | 업종코드 (선택) |
| `pageNo` | integer | 선택 | 페이지 번호 (기본 1) |
| `numOfRows` | integer | 선택 | 페이지당 결과 수 (기본 10, 최대 999) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/bid_notice \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `bid_award` — 낙찰 경쟁 분석

Analyze Korean public-sector award results: success-rate distribution and averages, winner concentration, low-rate notices. 공공기관 낙찰 결과를 모아 평균·중위 낙찰률, 낙찰률 분포, 업체별 낙찰 점유와 집중도(HHI), 저가 낙찰 공고를 분석합니다. 응답은 summary·distribution·competitors·low_rate·insights 이며 원문 목록은 제공하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `bizType` | string | 선택 | 업무구분 (물품·공사·용역·외자, 기본 용역) |
| `startDate` | string | 선택 | 조회 시작일 (YYYYMMDD 또는 YYYYMMDDHHMM) |
| `endDate` | string | 선택 | 조회 종료일 (YYYYMMDD 또는 YYYYMMDDHHMM) |
| `bidNtceNo` | string | 선택 | 입찰공고번호 (지정 시 공고번호로 조회) |
| `indstrytyCd` | string | 선택 | 업종코드 (선택) |
| `pageNo` | integer | 선택 | 페이지 번호 (기본 1) |
| `numOfRows` | integer | 선택 | 페이지당 결과 수 (기본 10, 최대 999) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/bid_award \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `bid_contract_lookup` — 조달청 계약 현황 조회

Look up Korean public procurement contracts (goods, services, construction, foreign) by agency name or item and a date range of up to 7 days. 계약기관명 또는 품명과 조회 기간(최대 7일)으로 물품·용역·공사·외자 계약 현황을 조회해 계약건명·체결일·금액·계약방법·계약상대를 정리합니다. 조건에 맞는 계약이 없으면 과금되지 않습니다. 계약기관명과 품명 중 하나 이상을 넣어야 하며 조회 기간은 시작일·종료일을 포함해 최대 7일입니다. 계약 구분을 생략하면 용역 계약을 조회합니다. 물품·공사·외자 계약은 kind 로 고릅니다. 조건에 맞는 계약이 100건을 넘으면 일부 안에서 최신순으로 정리합니다. 기관명·품명·기간을 좁혀 주세요. 조건에 맞는 계약이 없거나 조회에 실패하면 포인트가 차감되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `institution` | string | 선택 | 계약기관명입니다. 기관명의 일부 또는 전체로 찾습니다. 예: 조달청. item 과 둘 중 하나는 반드시 넣어야 합니다. |
| `item` | string | 선택 | 품명입니다. 품명의 일부 또는 전체로 찾습니다. 예: 컴퓨터. institution 과 둘 중 하나는 반드시 넣어야 합니다. |
| `date_from` | string | 필수 | 조회 시작일입니다. YYYYMMDD 또는 YYYY-MM-DD 형식입니다. |
| `date_to` | string | 필수 | 조회 종료일입니다. YYYYMMDD 또는 YYYY-MM-DD 형식이며 시작일부터 최대 7일 이내입니다. |
| `kind` | string | 선택 | 계약 구분입니다. service(용역, 기본)·goods(물품)·construction(공사)·foreign(외자) 중 하나입니다. |
| `limit` | integer | 선택 | 돌려받을 최대 건수(1~30, 기본 10)입니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/bid_contract_lookup \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"date_from":"<date_from>","date_to":"<date_to>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
