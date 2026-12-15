---
name: apick-registry-restrictions
description: "이미 발급받은 부동산 등기부로 말소되지 않은 압류·가압류·가처분·경매개시결정·가등기가 있는지 판정합니다. 신탁 등기가 있으면 따로 알려 줍니다. 전세·매매 계약 전 위험 확인에 씁니다. 등기부를 다시 발급하지 않습니다. 이미 발급받은 등기부를 다시 쓰므로 등기부 발급 비용은 따로 들지 않고 판정 1건만 과금됩니다. 없음(아니오)도 판정이 정상으로 끝났으므로 과금됩니다. 작업을 찾지 못했거나 요약을 읽지 못하면 과금되지 않습니다. 신탁 등기는 처분 제한 판정과 별도로 detail.trust 로 알려 줍니다. Use when the user asks for: 압류·가압류·경매 잔존 확인, registry restrictions. (APICK MCP: Check an already-issued Korean real-estate registry for un-cancelled seizures, provisional...)"
---

# APICK 압류·가압류·경매 잔존 확인

이미 발급받은 부동산 등기부로 말소되지 않은 압류·가압류·가처분·경매개시결정·가등기가 있는지 판정합니다. 신탁 등기가 있으면 따로 알려 줍니다. 전세·매매 계약 전 위험 확인에 씁니다. 등기부를 다시 발급하지 않습니다. 이미 발급받은 등기부를 다시 쓰므로 등기부 발급 비용은 따로 들지 않고 판정 1건만 과금됩니다. 없음(아니오)도 판정이 정상으로 끝났으므로 과금됩니다. 작업을 찾지 못했거나 요약을 읽지 못하면 과금되지 않습니다. 신탁 등기는 처분 제한 판정과 별도로 detail.trust 로 알려 줍니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-registry-restrictions https://apick.app/mcp/registry-restrictions \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `registry_restrictions`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `registry_restrictions` — 압류·가압류·경매 잔존 확인

## 입력과 호출 예시

### `registry_restrictions` — 압류·가압류·경매 잔존 확인

Check an already-issued Korean real-estate registry for un-cancelled seizures, provisional seizures, injunctions, auction orders or provisional registrations. 이미 발급받은 부동산 등기부로 말소되지 않은 압류·가압류·가처분·경매개시결정·가등기가 있는지 판정합니다. 신탁 등기가 있으면 따로 알려 줍니다. 전세·매매 계약 전 위험 확인에 씁니다. 등기부를 다시 발급하지 않습니다. 이미 발급받은 등기부를 다시 쓰므로 등기부 발급 비용은 따로 들지 않고 판정 1건만 과금됩니다. 없음(아니오)도 판정이 정상으로 끝났으므로 과금됩니다. 작업을 찾지 못했거나 요약을 읽지 못하면 과금되지 않습니다. 신탁 등기는 처분 제한 판정과 별도로 detail.trust 로 알려 줍니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `job_id` | string | 필수 | 이미 발급받은 부동산 등기부 작업 번호(registry_realestate_jobs_create 응답의 job_id). 본인 작업만 됩니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/registry_restrictions \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"job_id":"<job_id>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
