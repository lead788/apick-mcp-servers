---
name: apick-biz-registry-summary
description: "이미 발급받은 법인 등기부(job_id)로 상호·본점·자본금·회사성립연월일·임원 수를 요약해 드립니다. 거래처 등록·입점 심사·여신 심사에서 법인 기본정보를 확인할 때 씁니다. 등기부를 다시 발급하지 않습니다. 임원 주민등록번호·주소는 돌려주지 않습니다. 이미 발급받은 등기부를 다시 쓰므로 등기부 발급 비용은 따로 들지 않고 요약 1건만 과금됩니다. 요약할 항목을 읽지 못하면 판정하지 않고 과금되지 않습니다. 응답에는 임원 주민등록번호·주소를 싣지 않습니다(직위·성명·인원수만 싣습니다). Use when the user asks for: 법인등기 요약, biz registry summary. (APICK MCP: Summarize an already-issued Korean corporate registry document (name, head office, capital,...)"
---

# APICK 법인등기 요약

이미 발급받은 법인 등기부(job_id)로 상호·본점·자본금·회사성립연월일·임원 수를 요약해 드립니다. 거래처 등록·입점 심사·여신 심사에서 법인 기본정보를 확인할 때 씁니다. 등기부를 다시 발급하지 않습니다. 임원 주민등록번호·주소는 돌려주지 않습니다. 이미 발급받은 등기부를 다시 쓰므로 등기부 발급 비용은 따로 들지 않고 요약 1건만 과금됩니다. 요약할 항목을 읽지 못하면 판정하지 않고 과금되지 않습니다. 응답에는 임원 주민등록번호·주소를 싣지 않습니다(직위·성명·인원수만 싣습니다).

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-biz-registry-summary https://apick.app/mcp/biz-registry-summary \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `biz_registry_summary`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `biz_registry_summary` — 법인등기 요약

## 입력과 호출 예시

### `biz_registry_summary` — 법인등기 요약

Summarize an already-issued Korean corporate registry document (name, head office, capital, officer count) without re-issuing it. 이미 발급받은 법인 등기부(job_id)로 상호·본점·자본금·회사성립연월일·임원 수를 요약해 드립니다. 거래처 등록·입점 심사·여신 심사에서 법인 기본정보를 확인할 때 씁니다. 등기부를 다시 발급하지 않습니다. 임원 주민등록번호·주소는 돌려주지 않습니다. 이미 발급받은 등기부를 다시 쓰므로 등기부 발급 비용은 따로 들지 않고 요약 1건만 과금됩니다. 요약할 항목을 읽지 못하면 판정하지 않고 과금되지 않습니다. 응답에는 임원 주민등록번호·주소를 싣지 않습니다(직위·성명·인원수만 싣습니다).

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `job_id` | string | 필수 | 이미 발급받은 법인 등기부 작업 번호(registry_corporate_jobs_create 응답의 job_id). 본인 작업만 됩니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/biz_registry_summary \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"job_id":"<job_id>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
