---
name: apick-counterparty-compliance-report
description: "사업자등록번호(bizno)·기업 고유번호(corp_code)·기업명(name) 중 하나로 사업자 상태, 제재 명단 대조, 기업 개황을 한 번에 조회해 위험 등급과 근거를 돌려줍니다. 확인하지 못한 항목은 warnings에 표시합니다. Use when the user asks for: 거래처 컴플라이언스 리포트, counterparty compliance report. (APICK MCP: Build a counterparty compliance report for a Korean company.)"
---

# APICK 거래처 컴플라이언스 리포트

사업자등록번호(bizno)·기업 고유번호(corp_code)·기업명(name) 중 하나로 사업자 상태, 제재 명단 대조, 기업 개황을 한 번에 조회해 위험 등급과 근거를 돌려줍니다. 확인하지 못한 항목은 warnings에 표시합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-counterparty-compliance-report https://apick.app/mcp/counterparty-compliance-report \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `counterparty_compliance_report`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `counterparty_compliance_report` — 거래처 컴플라이언스 리포트

## 입력과 호출 예시

### `counterparty_compliance_report` — 거래처 컴플라이언스 리포트

Build a counterparty compliance report for a Korean company. 사업자등록번호(bizno)·기업 고유번호(corp_code)·기업명(name) 중 하나로 사업자 상태, 제재 명단 대조, 기업 개황을 한 번에 조회해 위험 등급과 근거를 돌려줍니다. 확인하지 못한 항목은 warnings에 표시합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `bizno` | string | 선택 | 사업자등록번호 10자리 |
| `corp_code` | string | 선택 | 기업 고유번호 8자리 |
| `name` | string | 선택 | 기업명 |
| `country` | string | 선택 | 제재 명단 기준 국가 코드, 기본 KR |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/counterparty_compliance_report \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
