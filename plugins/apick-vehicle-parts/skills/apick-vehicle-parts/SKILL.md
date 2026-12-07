---
name: apick-vehicle-parts
description: "제조사·차명·연식(선택)으로 그 차량에 적용되는 부품 목록을 조회합니다. 부품 분류(휠·전조등·후미등·브레이크·필터·엔진·구동·현가·조향·차체·외장)로 좁힐 수 있고, 응답에 품번·부품명·제조사와 기준 시점 참고가(최소·최대·판매처 수)가 담깁니다. 품번을 vehicle_part 에 넣으면 같은 부품의 적용 차량을 확인할 수 있습니다. 결과가 0건이면... Use when the user asks for: 차량 적용부품 조회, vehicle parts. (APICK MCP: Look up vehicle parts that fit a Korean-market vehicle by brand, model name and model year)"
---

# APICK 차량 적용부품 조회

제조사·차명·연식(선택)으로 그 차량에 적용되는 부품 목록을 조회합니다. 부품 분류(휠·전조등·후미등·브레이크·필터·엔진·구동·현가·조향·차체·외장)로 좁힐 수 있고, 응답에 품번·부품명·제조사와 기준 시점 참고가(최소·최대·판매처 수)가 담깁니다. 품번을 vehicle_part 에 넣으면 같은 부품의 적용 차량을 확인할 수 있습니다. 결과가 0건이면...

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-vehicle-parts https://apick.app/mcp/vehicle-parts \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `vehicle_parts`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `vehicle_parts` — 차량 적용부품 조회

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
