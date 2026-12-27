---
name: apick-building-std-value
description: "주소 또는 PNU(19자리)로 기준연도별 건축물 시가표준액과 연면적을 조회합니다. value_status가 confirmed이면 고시된 금액, calculated이면 빠진 줄을 같은 건물의 고시된 금액으로 계산한 것, provisional이면 고시 전 열람 금액, partial이면 둘이 섞인 것, unchecked이면 빠진 줄이 있는지 확인하지 못한 것, yearly_list이면 서울 지난 연도의 공개 금액입니다. 줄마다 original_std_value(원래 금액)와 calculated_std_value(계산된 금액, 없으면 null)를 나눠 돌려주고, 고시된 금액에는 가감산율이 이미 들어 있어 층별 감산을 다시 적용하면 안 됩니다. 한 호실이 여러 줄이면 줄별 금액과 합계를 돌려주며, 자료가 없으면 오류 대신 found=false와 \"자료 없음\"을 돌려주고 결과가 없는 경우도 정상 검색으로 과금합니다(입력 오류만 무과금). land_area(대지권 ㎡)를 보내면 개별공시지가 기준 토지분과 합계도 계산합니다. Use when the user asks for: 건축물 시가표준액 조회, building std value. (APICK MCP: Look up the local-tax standard market price of a building unit (officetel, commercial unit,...)"
---

# APICK 건축물 시가표준액 조회

주소 또는 PNU(19자리)로 기준연도별 건축물 시가표준액과 연면적을 조회합니다. value_status가 confirmed이면 고시된 금액, calculated이면 빠진 줄을 같은 건물의 고시된 금액으로 계산한 것, provisional이면 고시 전 열람 금액, partial이면 둘이 섞인 것, unchecked이면 빠진 줄이 있는지 확인하지 못한 것, yearly_list이면 서울 지난 연도의 공개 금액입니다. 줄마다 original_std_value(원래 금액)와 calculated_std_value(계산된 금액, 없으면 null)를 나눠 돌려주고, 고시된 금액에는 가감산율이 이미 들어 있어 층별 감산을 다시 적용하면 안 됩니다. 한 호실이 여러 줄이면 줄별 금액과 합계를 돌려주며, 자료가 없으면 오류 대신 found=false와 "자료 없음"을 돌려주고 결과가 없는 경우도 정상 검색으로 과금합니다(입력 오류만 무과금). land_area(대지권 ㎡)를 보내면 개별공시지가 기준 토지분과 합계도 계산합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-building-std-value https://apick.app/mcp/building-std-value \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `building_std_value`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `building_std_value` — 건축물 시가표준액 조회

## 입력과 호출 예시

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

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
