---
name: apick-business-lookup
description: "사업자등록번호로 사업자 상태·상세를 조회하고, 벤처·통신판매 신고, 세금 증빙 진위, 입찰 제재 업체를 확인합니다. Use when the user asks for: 사업자조회, 사업자등록번호, 휴폐업, 벤처확인, 통신판매업, 부정당업자. (APICK MCP: Korean business registration lookup, venture and e-commerce status, tax certificate checks)"
---

# APICK Business Lookup

사업자등록번호로 사업자 상태·상세를 조회하고, 벤처·통신판매 신고, 세금 증빙 진위, 입찰 제재 업체를 확인합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-business-lookup https://apick.app/mcp/business-lookup \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `biz_detail`, `venture_biz_info`, `ecommerce_registration`, `debarred_company`, `tax_cert_verify`, `tax_invoice_third_party_check`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `biz_detail` — 사업자 정보 조회
- `venture_biz_info` — 벤처기업 정보조회
- `ecommerce_registration` — 통신판매업 신고 조회
- `debarred_company` — 부정당제재 업체 조회
- `tax_cert_verify` — 국세 증명서 원본 확인
- `tax_invoice_third_party_check` — 전자세금계산서 발급사실 확인

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
