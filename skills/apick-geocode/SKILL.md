---
name: apick-geocode
description: "주소를 필지로 확정하고 PNU를 행정구역·지번 구조로 분해해 법정동·지역코드·공시지가 단가·좌표·주소 정규화 여부를 함께 돌려줍니다. addrType: parcel 지번, road 도로명, auto 자동(기본). Use when the user asks for: 주소·필지 입지 분석, geocode. (APICK MCP: Resolve a Korean address into a parcel and analyze its location: PNU breakdown, administrative...)"
---

# APICK 주소·필지 입지 분석

주소를 필지로 확정하고 PNU를 행정구역·지번 구조로 분해해 법정동·지역코드·공시지가 단가·좌표·주소 정규화 여부를 함께 돌려줍니다. addrType: parcel 지번, road 도로명, auto 자동(기본).

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-geocode https://apick.app/mcp/geocode \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `geocode`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `geocode` — 주소·필지 입지 분석

## 입력과 호출 예시

### `geocode` — 주소·필지 입지 분석

Resolve a Korean address into a parcel and analyze its location: PNU breakdown, administrative codes, official land price per square meter and coordinate. 주소를 필지로 확정하고 PNU를 행정구역·지번 구조로 분해해 법정동·지역코드·공시지가 단가·좌표·주소 정규화 여부를 함께 돌려줍니다. addrType: parcel 지번, road 도로명, auto 자동(기본).

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `address` | string | 선택 | 지번 또는 도로명 주소 (예: 서울특별시 강남구 역삼동 808) |
| `pnu` | string | 선택 | PNU(19자리). 주면 좌표 조회 없이 바로 조회합니다. |
| `addrType` | string | 선택 | 주소 유형 (기본 auto) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/geocode \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
