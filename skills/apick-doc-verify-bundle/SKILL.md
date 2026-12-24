---
name: apick-doc-verify-bundle
description: "등기 발급확인번호와 납세증명서 진위를 한 번에 확인합니다. 보낸 입력으로 조회할 수 있는 항목만 결과에 담기며, 구성원마다 성공·실패가 나뉘어 돌아옵니다. 성공한 조회가 있으면 묶음 요금을 한 번 과금하고, 전부 실패하면 과금하지 않습니다. Use when the user asks for: 증빙 문서 진위 묶음, doc verify bundle. (APICK MCP: Verify registry documents and tax certificates in one call.)"
---

# APICK 증빙 문서 진위 묶음

등기 발급확인번호와 납세증명서 진위를 한 번에 확인합니다. 보낸 입력으로 조회할 수 있는 항목만 결과에 담기며, 구성원마다 성공·실패가 나뉘어 돌아옵니다. 성공한 조회가 있으면 묶음 요금을 한 번 과금하고, 전부 실패하면 과금하지 않습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-doc-verify-bundle https://apick.app/mcp/doc-verify-bundle \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `doc_verify_bundle`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `doc_verify_bundle` — 증빙 문서 진위 묶음

## 입력과 호출 예시

### `doc_verify_bundle` — 증빙 문서 진위 묶음

Verify registry documents and tax certificates in one call. 등기 발급확인번호와 납세증명서 진위를 한 번에 확인합니다. 보낸 입력으로 조회할 수 있는 항목만 결과에 담기며, 구성원마다 성공·실패가 나뉘어 돌아옵니다. 성공한 조회가 있으면 묶음 요금을 한 번 과금하고, 전부 실패하면 과금하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `issue_no` | string | 선택 | 발급확인번호 12자리입니다. 등기 문서 확인 조회에 씁니다. |
| `kind` | string | 선택 | 문서 종류입니다. 기본 realestate입니다. |
| `cert_no` | string | 선택 | 증명서 발급번호 14자리입니다. 납세증명서 확인 조회에 씁니다. |
| `txpr_no` | string | 선택 | 등록번호입니다(주민 앞 6자리 또는 사업자등록번호 10자리). 납세증명서 확인 조회에 씁니다. |
| `txpr_clsf` | string | 선택 | 납세자 구분(01 개인·02 사업자)입니다. 생략하면 자동 판정합니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/data_result_doc_verify_bundle \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
