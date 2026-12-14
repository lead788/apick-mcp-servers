---
name: apick-vehicle-catalog
description: "차량을 제조사·차명·연식·등급 목록으로 조회합니다. 타이어 규격이 있으면 전륜·후륜 타이어와 휠 크기를 함께 돌려줍니다. 모든 조건을 비우면 전체 차량 목록을, maker만 넣으면 그 브랜드의 모든 차량을 돌려줍니다. 한 번에 최대 10,000건이며 다음오프셋으로 이어 조회합니다. 무료 상품이라 포인트가 차감되지 않습니다. Use when the user asks for: 차량목록 조회, vehicle catalog. (APICK MCP: List Korean-market vehicles as flat rows of brand, model, model year and trim, with tire sizes...)"
---

# APICK 차량목록 조회

차량을 제조사·차명·연식·등급 목록으로 조회합니다. 타이어 규격이 있으면 전륜·후륜 타이어와 휠 크기를 함께 돌려줍니다. 모든 조건을 비우면 전체 차량 목록을, maker만 넣으면 그 브랜드의 모든 차량을 돌려줍니다. 한 번에 최대 10,000건이며 다음오프셋으로 이어 조회합니다. 무료 상품이라 포인트가 차감되지 않습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-vehicle-catalog https://apick.app/mcp/vehicle-catalog \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `vehicle_catalog`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `vehicle_catalog` — 차량목록 조회

## 입력과 호출 예시

### `vehicle_catalog` — 차량목록 조회

List Korean-market vehicles as flat rows of brand, model, model year and trim, with tire sizes when known. 차량을 제조사·차명·연식·등급 목록으로 조회합니다. 타이어 규격이 있으면 전륜·후륜 타이어와 휠 크기를 함께 돌려줍니다. 모든 조건을 비우면 전체 차량 목록을, maker만 넣으면 그 브랜드의 모든 차량을 돌려줍니다. 한 번에 최대 10,000건이며 다음오프셋으로 이어 조회합니다. 무료 상품이라 포인트가 차감되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `maker` | string | 선택 | 브랜드. 예: 현대, 테슬라, BMW. 모르는 브랜드는 입력 오류(미과금) |
| `model` | string | 선택 | 차명. 예: 그랜저, 모델 Y. 정확히 맞는 차명이 없으면 그 글자가 들어간 차명으로 찾음 |
| `modelYear` | string | 선택 | 연식. 예: 2026, 26년식 |
| `trim` | string | 선택 | 등급. 예: 프리미엄 rwd |
| `tireOnly` | boolean | 선택 | true 면 타이어 규격이 있는 차량만 |
| `limit` | integer | 선택 | 최대 건수. 기본 1000, 최대 10000 |
| `offset` | integer | 선택 | 건너뛸 건수. 응답의 다음오프셋을 그대로 넣음 |
| `specId` | integer | 선택 | 제원관리번호. 넣으면 그 한 건만 차량(목록 한 행과 같은 모양)으로 돌려줌(다른 조건 무시, 없는 번호는 안내) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/vehicle_catalog \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
