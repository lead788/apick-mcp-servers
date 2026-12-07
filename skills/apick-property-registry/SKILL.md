---
name: apick-property-registry
description: "부동산·법인 등기부등본을 검색·열람·발급하고 발급 문서의 진위를 확인합니다. Use when the user asks for: 등기부등본, 등기발급, 법인등기, 부동산등기, 등기진위. (APICK MCP: Korean real estate and corporate registry search, issuance jobs and document verification)"
---

# APICK Property Registry

부동산·법인 등기부등본을 검색·열람·발급하고 발급 문서의 진위를 확인합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-property-registry https://apick.app/mcp/property-registry \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `registry_doc_verify`, `registry_realestate_search`, `registry_corporate_search`, `registry_realestate_jobs_create`, `registry_corporate_jobs_create`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `registry_doc_verify` — 등기·증명서 발급확인
- `registry_realestate_search` — 부동산 등기 검색
- `registry_corporate_search` — 법인 등기 검색
- `registry_realestate_jobs_create` — 부동산 등기 열람·발급
- `registry_corporate_jobs_create` — 법인 등기 열람·발급

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
