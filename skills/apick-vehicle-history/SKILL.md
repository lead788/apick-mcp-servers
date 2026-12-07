---
name: apick-vehicle-history
description: "차량 침수·폐차 이력과 하이패스 미납 내역을 조회합니다. Use when the user asks for: 침수차, 폐차이력, 하이패스미납, 차량이력. (APICK MCP: Korean vehicle flood and scrap history and highway toll unpaid checks)"
---

# APICK Vehicle History

차량 침수·폐차 이력과 하이패스 미납 내역을 조회합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-vehicle-history https://apick.app/mcp/vehicle-history \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `get_car_flooding`, `get_car_scrap`, `hipass_unpaid`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `get_car_flooding` — 차량 침수차 여부 조회
- `get_car_scrap` — 차량 폐차사고처리 여부 조회
- `hipass_unpaid` — 하이패스 미납 여부 조회

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
