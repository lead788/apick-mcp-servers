---
name: apick-vehicle-part
description: "품번으로 부품정보(분류·부품명·제조사·참고가·판매처)와 그 부품이 맞는 적용 차량 목록(최대 200건)을 조회합니다. 하이픈·공백 표기는 자동으로 정리하고, 정확히 같은 품번이 없으면 비슷한 품번 후보를 안내합니다. 찾지 못해도 정상 검색으로 과금됩니다(입력 오류만 무과금). Use when the user asks for: 부품 품번 조회, vehicle part. (APICK MCP: Look up a vehicle part and the vehicles it fits by OEM part number)"
---

# APICK 부품 품번 조회

품번으로 부품정보(분류·부품명·제조사·참고가·판매처)와 그 부품이 맞는 적용 차량 목록(최대 200건)을 조회합니다. 하이픈·공백 표기는 자동으로 정리하고, 정확히 같은 품번이 없으면 비슷한 품번 후보를 안내합니다. 찾지 못해도 정상 검색으로 과금됩니다(입력 오류만 무과금).

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-vehicle-part https://apick.app/mcp/vehicle-part \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `vehicle_part`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `vehicle_part` — 부품 품번 조회

## 입력과 호출 예시

### `vehicle_part` — 부품 품번 조회

Look up a vehicle part and the vehicles it fits by OEM part number. OEM 품번으로 부품정보(분류·부품명·제조사·참고가·판매처)와 그 부품이 맞는 적용 차량 목록(최대 200건), 구조화된 적용성(연식 범위·엔진·바디·트림)을 조회합니다. 하이픈·공백 표기는 자동으로 정리하고, 정확히 같은 품번이 없으면 비슷한 품번 후보를 안내합니다. 찾지 못해도 정상 검색으로 과금됩니다(입력 오류만 무과금).

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `partNo` | string | 필수 | OEM 품번. 예: 52910-H5000, 58101J3000 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/vehicle_part \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"partNo":"<partNo>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
