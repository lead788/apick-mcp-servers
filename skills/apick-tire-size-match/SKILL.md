---
name: apick-tire-size-match
description: "차종 제원에서 타이어 규격을 찾아 입력한 규격과 같은지 예/아니오로 답합니다. 타이어 교체·구매 전 규격 확인에 씁니다. 차종 제원의 타이어 규격과 대조했으면 과금됩니다. 차종을 찾지 못하면 과금되지 않습니다. Use when the user asks for: 타이어 규격 일치 확인, tire size match. (APICK MCP: Check whether a tire size matches the vehicle specification for a model.)"
---

# APICK 타이어 규격 일치 확인

차종 제원에서 타이어 규격을 찾아 입력한 규격과 같은지 예/아니오로 답합니다. 타이어 교체·구매 전 규격 확인에 씁니다. 차종 제원의 타이어 규격과 대조했으면 과금됩니다. 차종을 찾지 못하면 과금되지 않습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-tire-size-match https://apick.app/mcp/tire-size-match \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `tire_size_match`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `tire_size_match` — 타이어 규격 일치 확인

## 입력과 호출 예시

### `tire_size_match` — 타이어 규격 일치 확인

Check whether a tire size matches the vehicle specification for a model. 차종 제원에서 타이어 규격을 찾아 입력한 규격과 같은지 예/아니오로 답합니다. 타이어 교체·구매 전 규격 확인에 씁니다. 차종 제원의 타이어 규격과 대조했으면 과금됩니다. 차종을 찾지 못하면 과금되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `model` | string | 필수 | 차명. 예: 아반떼 |
| `maker` | string | 선택 | 제조사. 예: 현대 |
| `modelYear` | string | 선택 | 연식. 예: 2022 |
| `tire_size` | string | 필수 | 확인할 타이어 규격. 예: 205/55R16 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/tire_size_match \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"model":"<model>","tire_size":"<tire_size>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
