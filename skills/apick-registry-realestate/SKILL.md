---
name: apick-registry-realestate
description: "검색 결과의 대상을 지정하면 결제와 PDF 확보를 같은 호출에서 끝내고 PDF 를 돌려줍니다. 주소(query)로 접수하면 입력 주소와 정확히 맞는 등기부 중 맨 위 대상을 발급하므로(같은 주소에 건물이 여러 개여도 맨 위), 특정 건물·호실은 pin(부동산고유번호) 접수를 권장합니다. 최대 180초까지 걸릴 수 있습니다. 열람(view) 1300P,... Use when the user asks for: 부동산 등기 열람·발급, registry realestate. (APICK MCP: View and issue a real estate registry certificate in one call)"
---

# APICK 부동산 등기 열람·발급

검색 결과의 대상을 지정하면 결제와 PDF 확보를 같은 호출에서 끝내고 PDF 를 돌려줍니다. 주소(query)로 접수하면 입력 주소와 정확히 맞는 등기부 중 맨 위 대상을 발급하므로(같은 주소에 건물이 여러 개여도 맨 위), 특정 건물·호실은 pin(부동산고유번호) 접수를 권장합니다. 최대 180초까지 걸릴 수 있습니다. 열람(view) 1300P,...

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-registry-realestate https://apick.app/mcp/registry-realestate \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `registry_realestate_jobs_create`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `registry_realestate_jobs_create` — 부동산 등기 열람·발급

## 입력과 호출 예시

### `registry_realestate_jobs_create` — 부동산 등기 열람·발급

View and issue a real estate registry certificate in one call. 검색 결과의 대상을 지정하면 결제와 PDF 확보를 같은 호출에서 끝내고 PDF 를 돌려줍니다. 주소(query)로 접수하면 입력 주소와 정확히 맞는 등기부 중 맨 위 대상을 발급하므로(같은 주소에 건물이 여러 개여도 맨 위), 발급 전에 부동산 등기 검색(POST /rest/registry_realestate_search)으로 kind·status·address를 확인하고 특정 건물·호실은 pin(부동산고유번호) 접수를 권장합니다. 최대 180초까지 걸릴 수 있습니다. 열람(view) 1300P, 발급(issue) 1700P(PDF 전송 포함). 발급이 실패하면 같은 job_id 로 결과 조회(POST /rest/registry_jobs/:job_id/download)를 호출할 때 접수 때 차감한 금액을 환급합니다. 단, 주소 검색 결과가 없는 실패(REGISTRY_ADDRESS_NOT_FOUND)는 주소 검색 최소 수수료 40P를 뺀 금액만 환급하므로 부동산고유번호(pin) 또는 법인등록번호로 대상을 지정하거나 부동산 등기 검색으로 발급 대상을 확인하세요. 결과 조회를 하지 않으면 환급되지 않고, 접수 후 24시간이 지난 조회는 환급되지 않습니다. 이미 발급한 PDF는 응답 헤더 X-Apick-Job-Id 를 job_id 로 POST /rest/registry_jobs/:job_id/download 에 보내 다시 받을 수 있습니다(건당 30P, 횟수 제한 없음).

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `query` | string | 선택 | 검색에 사용한 주소 또는 부동산고유번호 |
| `pin` | string | 선택 | 부동산고유번호 14자리. 특정 대상을 정확히 받으려면 권장 |
| `index` | integer | 선택 | 주소(query) 접수 때 입력 주소와 맞는 결과 중 순번(1부터), 기본 1(맨 위) |
| `usage` | string | 선택 | 열람(view)·발급(issue) 등, 기본 view |
| `record_scope` | string | 선택 | 전부(all)·일부(part), 기본 all |
| `include_cancelled` | boolean | 선택 | 말소사항 포함 여부, 기본 true |
| `publish_resident_no` | boolean | 선택 | 항상 `false` 만 가능합니다(주민등록번호 비공개 발급). `true` 는 400 으로 거절됩니다 |
| `extras` | object | 선택 | { joint_collateral: false }를 보내면 공동담보목록이 온라인 발급 한도를 넘을 때만 빼고 발급. 기본은 포함 |
| `idempotency_key` | string | 선택 | 중복 결제 방지 키. 같은 키로 다시 호출하면 기존 작업의 PDF를 받습니다 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/registry_realestate_jobs \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
