---
name: apick-registry-owner-match
description: "이미 발급받은 부동산 등기부로, 계약 상대방 이름이 현재 소유자(공유자 포함)와 일치하는지 판정합니다. 전세·매매 계약 전에 집주인 본인 여부를 확인할 때 씁니다. 등기부를 다시 발급하지 않습니다. 이미 발급받은 등기부를 다시 쓰므로 등기부 발급 비용은 따로 들지 않고 판정 1건만 과금됩니다. 일치하지 않아도(아니오) 판정이 정상으로 끝났으므로 과금됩니다. 작업을 찾지 못했거나 요약에서 소유자를 읽지 못하면 과금되지 않습니다. 응답에는 소유자 이름을 싣지 않고 일치 여부와 현재 소유자(공유자) 수만 싣습니다. Use when the user asks for: 등기부 현재 소유자 일치 확인, registry owner match. (APICK MCP: Check whether a given name is a current owner on an already-issued Korean real-estate registry...)"
---

# APICK 등기부 현재 소유자 일치 확인

이미 발급받은 부동산 등기부로, 계약 상대방 이름이 현재 소유자(공유자 포함)와 일치하는지 판정합니다. 전세·매매 계약 전에 집주인 본인 여부를 확인할 때 씁니다. 등기부를 다시 발급하지 않습니다. 이미 발급받은 등기부를 다시 쓰므로 등기부 발급 비용은 따로 들지 않고 판정 1건만 과금됩니다. 일치하지 않아도(아니오) 판정이 정상으로 끝났으므로 과금됩니다. 작업을 찾지 못했거나 요약에서 소유자를 읽지 못하면 과금되지 않습니다. 응답에는 소유자 이름을 싣지 않고 일치 여부와 현재 소유자(공유자) 수만 싣습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-registry-owner-match https://apick.app/mcp/registry-owner-match \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `registry_owner_match`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `registry_owner_match` — 등기부 현재 소유자 일치 확인

## 입력과 호출 예시

### `registry_owner_match` — 등기부 현재 소유자 일치 확인

Check whether a given name is a current owner on an already-issued Korean real-estate registry document. 이미 발급받은 부동산 등기부로, 계약 상대방 이름이 현재 소유자(공유자 포함)와 일치하는지 판정합니다. 전세·매매 계약 전에 집주인 본인 여부를 확인할 때 씁니다. 등기부를 다시 발급하지 않습니다. 이미 발급받은 등기부를 다시 쓰므로 등기부 발급 비용은 따로 들지 않고 판정 1건만 과금됩니다. 일치하지 않아도(아니오) 판정이 정상으로 끝났으므로 과금됩니다. 작업을 찾지 못했거나 요약에서 소유자를 읽지 못하면 과금되지 않습니다. 응답에는 소유자 이름을 싣지 않고 일치 여부와 현재 소유자(공유자) 수만 싣습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `job_id` | string | 필수 | 이미 발급받은 부동산 등기부 작업 번호(registry_realestate_jobs_create 응답의 job_id). 본인 작업만 됩니다. |
| `owner_name` | string | 필수 | 확인할 이름(개인 이름 또는 법인명). 공백·(주)·주식회사 표기 차이는 무시합니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/registry_owner_match \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"job_id":"<job_id>","owner_name":"<owner_name>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
