---
name: apick-registry-secured-rights
description: "이미 발급받은 부동산 등기부로 말소되지 않은 근저당권·전세권·임차권이 있는지 판정하고 채권최고액·전세금 합계를 알려 줍니다. 전세 보증금 안전성·선순위 채권을 볼 때 씁니다. 등기부를 다시 발급하지 않습니다. 이미 발급받은 등기부를 다시 쓰므로 등기부 발급 비용은 따로 들지 않고 판정 1건만 과금됩니다. 없음(아니오)도 판정이 정상으로 끝났으므로 과금됩니다. 작업을 찾지 못했거나 요약을 읽지 못하면 과금되지 않습니다. 금액은 등기부에 적힌 채권최고액·전세금이며 실제 남은 대출 잔액이 아닙니다. Use when the user asks for: 근저당·전세권 잔존 확인(금액 합계), registry secured rights. (APICK MCP: Check an already-issued Korean real-estate registry for un-cancelled mortgages, jeonse or lease...)"
---

# APICK 근저당·전세권 잔존 확인(금액 합계)

이미 발급받은 부동산 등기부로 말소되지 않은 근저당권·전세권·임차권이 있는지 판정하고 채권최고액·전세금 합계를 알려 줍니다. 전세 보증금 안전성·선순위 채권을 볼 때 씁니다. 등기부를 다시 발급하지 않습니다. 이미 발급받은 등기부를 다시 쓰므로 등기부 발급 비용은 따로 들지 않고 판정 1건만 과금됩니다. 없음(아니오)도 판정이 정상으로 끝났으므로 과금됩니다. 작업을 찾지 못했거나 요약을 읽지 못하면 과금되지 않습니다. 금액은 등기부에 적힌 채권최고액·전세금이며 실제 남은 대출 잔액이 아닙니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-registry-secured-rights https://apick.app/mcp/registry-secured-rights \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `registry_secured_rights`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `registry_secured_rights` — 근저당·전세권 잔존 확인(금액 합계)

## 입력과 호출 예시

### `registry_secured_rights` — 근저당·전세권 잔존 확인(금액 합계)

Check an already-issued Korean real-estate registry for un-cancelled mortgages, jeonse or lease rights and sum their registered amounts. 이미 발급받은 부동산 등기부로 말소되지 않은 근저당권·전세권·임차권이 있는지 판정하고 채권최고액·전세금 합계를 알려 줍니다. 전세 보증금 안전성·선순위 채권을 볼 때 씁니다. 등기부를 다시 발급하지 않습니다. 이미 발급받은 등기부를 다시 쓰므로 등기부 발급 비용은 따로 들지 않고 판정 1건만 과금됩니다. 없음(아니오)도 판정이 정상으로 끝났으므로 과금됩니다. 작업을 찾지 못했거나 요약을 읽지 못하면 과금되지 않습니다. 금액은 등기부에 적힌 채권최고액·전세금이며 실제 남은 대출 잔액이 아닙니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `job_id` | string | 필수 | 이미 발급받은 부동산 등기부 작업 번호(registry_realestate_jobs_create 응답의 job_id). 본인 작업만 됩니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/registry_secured_rights \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"job_id":"<job_id>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
