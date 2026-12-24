---
name: apick-std-price-commercial
description: "주소(지번·도로명) 또는 법정동코드+번지로 기준시가(㎡당 고시가격)·전용면적·호별 기준시가·고시일자를 조회합니다. unit_no(호실 번호)를 함께 보내면 해당 호실만, 없으면 최대 50건 목록을 돌려주며, 고시되지 않은 지역은 count 0으로 응답합니다. Use when the user asks for: 상가·오피스텔 기준시가, std price commercial. (APICK MCP: Look up the official standard price of a commercial building unit or officetel in Korea by address)"
---

# APICK 상가·오피스텔 기준시가

주소(지번·도로명) 또는 법정동코드+번지로 기준시가(㎡당 고시가격)·전용면적·호별 기준시가·고시일자를 조회합니다. unit_no(호실 번호)를 함께 보내면 해당 호실만, 없으면 최대 50건 목록을 돌려주며, 고시되지 않은 지역은 count 0으로 응답합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-std-price-commercial https://apick.app/mcp/std-price-commercial \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `std_price_commercial`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `std_price_commercial` — 상가·오피스텔 기준시가

## 입력과 호출 예시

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

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
