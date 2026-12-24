---
name: apick-address-realestate-bundle
description: "주소 정리 3종과 매매·전월세 실거래가를 한 번에 조회합니다. 보낸 입력으로 조회할 수 있는 항목만 결과에 담기며, 구성원마다 성공·실패가 나뉘어 돌아옵니다. 성공한 조회가 있으면 묶음 요금을 한 번 과금하고, 전부 실패하면 과금하지 않습니다. Use when the user asks for: 주소·실거래가 묶음, address realestate bundle. (APICK MCP: Address cleanup plus real estate trade and rent prices in one call.)"
---

# APICK 주소·실거래가 묶음

주소 정리 3종과 매매·전월세 실거래가를 한 번에 조회합니다. 보낸 입력으로 조회할 수 있는 항목만 결과에 담기며, 구성원마다 성공·실패가 나뉘어 돌아옵니다. 성공한 조회가 있으면 묶음 요금을 한 번 과금하고, 전부 실패하면 과금하지 않습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-address-realestate-bundle https://apick.app/mcp/address-realestate-bundle \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `address_realestate_bundle`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `address_realestate_bundle` — 주소·실거래가 묶음

## 입력과 호출 예시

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

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
