---
name: apick-tax-certificates
description: "개인·사업자 세무 증빙서류(사업자 증빙 묶음, 세무 서류 묶음)를 발급·조회합니다. Use when the user asks for: 세무증빙, 납세증명, 사업자증빙, 세무서류묶음. (APICK MCP: Business tax certificate and tax document bundles for individuals and businesses)"
---

# APICK Tax Certificates

개인·사업자 세무 증빙서류(사업자 증빙 묶음, 세무 서류 묶음)를 발급·조회합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-tax-certificates https://apick.app/mcp/tax-certificates \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `req_business_cert_bundle`, `get_business_cert_bundle`, `req_hometax_bundle`, `get_hometax_bundle`, `req_hometax_biz_bundle`, `get_hometax_biz_bundle`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `req_business_cert_bundle` — 사업자 증빙서류 통합발급 인증 요청
- `get_business_cert_bundle` — 사업자 증빙서류 통합발급 결과
- `req_hometax_bundle` — 개인 국세 통합조회 인증 요청
- `get_hometax_bundle` — 개인 국세 통합조회 결과
- `req_hometax_biz_bundle` — 사업자 국세 통합조회 인증 요청
- `get_hometax_biz_bundle` — 사업자 국세 통합조회 결과

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
