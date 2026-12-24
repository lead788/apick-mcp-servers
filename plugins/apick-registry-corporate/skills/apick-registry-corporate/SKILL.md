---
name: apick-registry-corporate
description: "법인등록번호로 열람·발급을 끝내고 PDF 를 돌려줍니다. 최대 180초까지 걸릴 수 있습니다. 열람(view) 1300P, 발급(issue) 1700P(PDF 전송 포함). 발급이 실패하면 같은 job_id 로 결과 조회(POST /rest/registry_jobs/:job_id/download)를 호출할 때 접수 때 차감한 금액을 환급합니다. 결과 ... Use when the user asks for: 법인 등기 열람·발급, registry corporate. (APICK MCP: View and issue a corporate registry certificate in one call)"
---

# APICK 법인 등기 열람·발급

법인등록번호로 열람·발급을 끝내고 PDF 를 돌려줍니다. 최대 180초까지 걸릴 수 있습니다. 열람(view) 1300P, 발급(issue) 1700P(PDF 전송 포함). 발급이 실패하면 같은 job_id 로 결과 조회(POST /rest/registry_jobs/:job_id/download)를 호출할 때 접수 때 차감한 금액을 환급합니다. 결과 ...

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-registry-corporate https://apick.app/mcp/registry-corporate \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `registry_corporate_jobs_create`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `registry_corporate_jobs_create` — 법인 등기 열람·발급

## 입력과 호출 예시

### `registry_corporate_jobs_create` — 법인 등기 열람·발급

View and issue a corporate registry certificate in one call. 법인등록번호로 열람·발급을 끝내고 PDF 를 돌려줍니다. 본점·지점 등 등기부가 여러 개이고 폐지된 지점(기타폐쇄)이 검색될 수 있으므로, 발급 전에 법인 등기 검색(POST /rest/registry_corporate_search)으로 office_type(본점/지점)·status·erased를 확인하고 본점 행의 index를 보내세요. index를 생략하면 본점(말소 기록 제외)이 자동 선택됩니다. 최대 180초까지 걸릴 수 있습니다. 열람(view) 1300P, 발급(issue) 1700P(PDF 전송 포함). 발급이 실패하면 같은 job_id 로 결과 조회(POST /rest/registry_jobs/:job_id/download)를 호출할 때 접수 때 차감한 금액을 환급합니다. 결과 조회를 하지 않으면 환급되지 않고, 접수 후 24시간이 지난 조회는 환급되지 않습니다. 이미 발급한 PDF는 응답 헤더 X-Apick-Job-Id 를 job_id 로 POST /rest/registry_jobs/:job_id/download 에 보내 다시 받을 수 있습니다(건당 30P, 횟수 제한 없음).

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `corp_reg_no` | string | 선택 | 법인등록번호 13자리 |
| `biz_no` | string | 선택 | 사업자등록번호 10자리(corp_reg_no가 없을 때) |
| `index` | integer | 선택 | 법인 등기 검색(POST /rest/registry_corporate_search) 결과의 행 번호(1부터). 생략하면 본점(말소 기록 제외)을 자동 선택합니다. 폐지된 지점이 나가지 않도록 검색 결과의 office_type·status·erased를 확인한 뒤 본점 행의 index를 보내세요. |
| `usage` | string | 선택 | 열람(view)·발급(issue), 기본 view |
| `include_cancelled` | boolean | 선택 | 말소사항 포함 여부, 기본 true. false면 현재 유효사항만 |
| `include_branches` | boolean | 선택 | 지점/분사무소 포함 여부, 기본 true. 과다등기면 false로 빼고 다시 접수 |
| `include_managers` | boolean | 선택 | 지배인/대리인 포함 여부, 기본 true. 과다등기면 false로 빼고 다시 접수 |
| `overload_fallback` | boolean | 선택 | 지점/분사무소·지배인/대리인 중 하나만 선택할 수 있는 법인의 처리. 기본은 실패 처리, true면 가능한 항목만 남겨 발급 |
| `idempotency_key` | string | 선택 | 중복 결제 방지 키. 같은 키로 다시 호출하면 기존 작업의 PDF를 받습니다 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/registry_corporate_jobs \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
