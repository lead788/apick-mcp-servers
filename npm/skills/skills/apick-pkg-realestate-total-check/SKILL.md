---
name: apick-pkg-realestate-total-check
description: "주소 하나로 건물 기본 정보, 내진설계, 지역지구 지정, 토지·공시지가, 지역 매매 시세 추이, 전세가율을 한 번에 조회합니다. 필지번호나 지역코드를 따로 찾을 필요가 없고, 조회하지 못한 항목은 과금하지 않습니다. 여섯 항목이 모두 조회되면 230P, 일부만 조회되면 조회된 항목만큼만 과금됩니다. 모두 실패하면 과금되지 않습니다. 매매 시세와 전세가율은 해당 시군구의 실거래 신고를 기준으로 계산합니다. 건물이 없는 토지나 거래가 없는 달은 그 항목만 error 로 표시되고 과금되지 않습니다. Use when the user asks for: 부동산 통합 조회 패키지, pkg realestate total check. (APICK MCP: One-call Korean property report by address: building profile, seismic design, zoning, land and...)"
---

# APICK 부동산 통합 조회 패키지

주소 하나로 건물 기본 정보, 내진설계, 지역지구 지정, 토지·공시지가, 지역 매매 시세 추이, 전세가율을 한 번에 조회합니다. 필지번호나 지역코드를 따로 찾을 필요가 없고, 조회하지 못한 항목은 과금하지 않습니다. 여섯 항목이 모두 조회되면 230P, 일부만 조회되면 조회된 항목만큼만 과금됩니다. 모두 실패하면 과금되지 않습니다. 매매 시세와 전세가율은 해당 시군구의 실거래 신고를 기준으로 계산합니다. 건물이 없는 토지나 거래가 없는 달은 그 항목만 error 로 표시되고 과금되지 않습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-pkg-realestate-total-check https://apick.app/mcp/pkg-realestate-total-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `pkg_realestate_total_check`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `pkg_realestate_total_check` — 부동산 통합 조회 패키지

## 입력과 호출 예시

### `pkg_realestate_total_check` — 부동산 통합 조회 패키지

One-call Korean property report by address: building profile, seismic design, zoning, land and official price, area sale-price trend and jeonse ratio. 주소 하나로 건물 기본 정보, 내진설계, 지역지구 지정, 토지·공시지가, 지역 매매 시세 추이, 전세가율을 한 번에 조회합니다. 필지번호나 지역코드를 따로 찾을 필요가 없고, 조회하지 못한 항목은 과금하지 않습니다. 여섯 항목이 모두 조회되면 230P, 일부만 조회되면 조회된 항목만큼만 과금됩니다. 모두 실패하면 과금되지 않습니다. 매매 시세와 전세가율은 해당 시군구의 실거래 신고를 기준으로 계산합니다. 건물이 없는 토지나 거래가 없는 달은 그 항목만 error 로 표시되고 과금되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `address` | string | 선택 | 지번 또는 도로명 주소(최대 200자). pnu 가 없으면 필요합니다. |
| `pnu` | string | 선택 | 필지고유번호 19자리. 넣으면 address 대신 씁니다. |
| `dealYmd` | string | 선택 | 시세 기준월 YYYYMM. 생략하면 지난달입니다. |
| `complex` | string | 선택 | 아파트 단지명 일부. 넣으면 매매 시세를 그 단지로 좁힙니다. |
| `dongNm` | string | 선택 | 동 이름. 예: 101동. 동이 여럿인 건물에서 씁니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/pkg_realestate_total_check \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
