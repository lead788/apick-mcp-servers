---
name: apick-company-bid-bundle
description: "사업자 확인 3종과 입찰공고·낙찰 결과를 한 번에 조회합니다. 보낸 입력으로 조회할 수 있는 항목만 결과에 담기며, 구성원마다 성공·실패가 나뉘어 돌아옵니다. 성공한 조회가 있으면 묶음 요금을 한 번 과금하고, 전부 실패하면 과금하지 않습니다. Use when the user asks for: 기업·입찰 확인 묶음, company bid bundle. (APICK MCP: Company and public bid check in one call.)"
---

# APICK 기업·입찰 확인 묶음

사업자 확인 3종과 입찰공고·낙찰 결과를 한 번에 조회합니다. 보낸 입력으로 조회할 수 있는 항목만 결과에 담기며, 구성원마다 성공·실패가 나뉘어 돌아옵니다. 성공한 조회가 있으면 묶음 요금을 한 번 과금하고, 전부 실패하면 과금하지 않습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-company-bid-bundle https://apick.app/mcp/company-bid-bundle \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `company_bid_bundle`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `company_bid_bundle` — 기업·입찰 확인 묶음

## 입력과 호출 예시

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

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
