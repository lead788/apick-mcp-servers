---
name: apick-contract-clause-extract
description: "계약서 텍스트에서 해지·손해배상·지급·기한 등 핵심 조항을 원문 구절과 요약으로 정리합니다. 계약 검토 전 쟁점 파악에 씁니다. 계약 조항을 하나 이상 추출하면 과금됩니다. 입력이 비었거나 조항을 찾지 못하면 과금되지 않습니다. Use when the user asks for: 계약 핵심 조항 추출, contract clause extract. (APICK MCP: Extract key contract clauses with quotes and summaries from contract text.)"
---

# APICK 계약 핵심 조항 추출

계약서 텍스트에서 해지·손해배상·지급·기한 등 핵심 조항을 원문 구절과 요약으로 정리합니다. 계약 검토 전 쟁점 파악에 씁니다. 계약 조항을 하나 이상 추출하면 과금됩니다. 입력이 비었거나 조항을 찾지 못하면 과금되지 않습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-contract-clause-extract https://apick.app/mcp/contract-clause-extract \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `contract_clause_extract`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `contract_clause_extract` — 계약 핵심 조항 추출

## 입력과 호출 예시

### `contract_clause_extract` — 계약 핵심 조항 추출

Extract key contract clauses with quotes and summaries from contract text. 계약서 텍스트에서 해지·손해배상·지급·기한 등 핵심 조항을 원문 구절과 요약으로 정리합니다. 계약 검토 전 쟁점 파악에 씁니다. 계약 조항을 하나 이상 추출하면 과금됩니다. 입력이 비었거나 조항을 찾지 못하면 과금되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `text` | string | 필수 | 검토할 계약서 텍스트(최대 12000자). |
| `clause_types` | array | 선택 | 우선 추출할 조항 유형 목록(해지·손해배상·지급·기한 등). |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/contract_clause_extract \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"text":"<text>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
