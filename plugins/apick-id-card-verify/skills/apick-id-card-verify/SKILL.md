---
name: apick-id-card-verify
description: "주민등록증·운전면허증·여권·외국인등록증 진위를 정보 입력 또는 신분증 이미지로 확인합니다. Use when the user asks for: 신분증진위확인, 주민등록증, 운전면허진위, 여권진위, 외국인등록증. (APICK MCP: Verify Korean resident ID, driver license, passport and alien registration authenticity)"
---

# APICK ID Card Verify

주민등록증·운전면허증·여권·외국인등록증 진위를 정보 입력 또는 신분증 이미지로 확인합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-id-card-verify https://apick.app/mcp/id-card-verify \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `identi_card1`, `identi_card2`, `identi_card3`, `identi_card4`, `identi_card5`, `identi_card_image1` 외 4개.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `identi_card1` — [Text] 주민등록증 진위 확인
- `identi_card2` — [Text] 운전면허증 진위 확인
- `identi_card3` — [Text] 여권 진위 확인
- `identi_card4` — [Text] 주민등록등본 진위 확인
- `identi_card5` — [Text] 외국인등록증 진위 확인
- `identi_card_image1` — [Image/PDF] 주민등록증 진위 확인
- `identi_card_image2` — [Image/PDF] 운전면허증 진위 확인
- `identi_card_image3` — [Image/PDF] 여권 진위 확인
- `identi_card_image4` — [Image/PDF] 주민등록등본 진위 확인
- `identi_card_image5` — [Image/PDF] 외국인등록증 진위 확인

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
