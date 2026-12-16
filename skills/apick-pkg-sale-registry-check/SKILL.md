---
name: apick-pkg-sale-registry-check
description: "이미 발급받은 부동산 등기부 하나로 현재 소유자 일치, 근저당·전세권 잔존(금액 합계), 압류·가압류·경매 잔존, 신탁 등기, 공유(지분) 소유를 한 번에 판정합니다. 등기부를 다시 발급하지 않습니다. 다섯 항목이 모두 판정되면 80P, 일부만 판정되면 판정된 항목만큼만 과금됩니다. 모두 실패하면 과금되지 않습니다. summary.flagged 에 위험으로 나온 항목 키가 들어 있습니다(소유자 불일치, 근저당·압류·신탁 잔존, 공유 소유). 등기부 발급은 이 묶음에 포함되지 않으며 정가로 따로 발급합니다. Use when the user asks for: 매매 계약 전 등기부 점검 묶음, pkg sale registry check. (APICK MCP: One-call pre-purchase check on an already-issued Korean real-estate registry: owner match,...)"
---

# APICK 매매 계약 전 등기부 점검 묶음

이미 발급받은 부동산 등기부 하나로 현재 소유자 일치, 근저당·전세권 잔존(금액 합계), 압류·가압류·경매 잔존, 신탁 등기, 공유(지분) 소유를 한 번에 판정합니다. 등기부를 다시 발급하지 않습니다. 다섯 항목이 모두 판정되면 80P, 일부만 판정되면 판정된 항목만큼만 과금됩니다. 모두 실패하면 과금되지 않습니다. summary.flagged 에 위험으로 나온 항목 키가 들어 있습니다(소유자 불일치, 근저당·압류·신탁 잔존, 공유 소유). 등기부 발급은 이 묶음에 포함되지 않으며 정가로 따로 발급합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-pkg-sale-registry-check https://apick.app/mcp/pkg-sale-registry-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `pkg_sale_registry_check`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `pkg_sale_registry_check` — 매매 계약 전 등기부 점검 묶음

## 입력과 호출 예시

### `pkg_sale_registry_check` — 매매 계약 전 등기부 점검 묶음

One-call pre-purchase check on an already-issued Korean real-estate registry: owner match, mortgages, seizures, trust registration and co-ownership. 이미 발급받은 부동산 등기부 하나로 현재 소유자 일치, 근저당·전세권 잔존(금액 합계), 압류·가압류·경매 잔존, 신탁 등기, 공유(지분) 소유를 한 번에 판정합니다. 등기부를 다시 발급하지 않습니다. 다섯 항목이 모두 판정되면 80P, 일부만 판정되면 판정된 항목만큼만 과금됩니다. 모두 실패하면 과금되지 않습니다. summary.flagged 에 위험으로 나온 항목 키가 들어 있습니다(소유자 불일치, 근저당·압류·신탁 잔존, 공유 소유). 등기부 발급은 이 묶음에 포함되지 않으며 정가로 따로 발급합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `job_id` | string | 필수 | 이미 발급받은 부동산 등기부 작업 번호(registry_realestate_jobs_create 응답의 job_id). 본인 작업만 됩니다. |
| `owner_name` | string | 필수 | 매도인(현재 소유자로 알고 있는 사람) 이름. 공백·(주) 표기 차이는 무시합니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/pkg_sale_registry_check \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"job_id":"<job_id>","owner_name":"<owner_name>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
