---
name: apick-pension-records
description: "국민연금 가입·경력·납부·수령·공제 증명서와 가입 내역을 접수·조회합니다. Use when the user asks for: 국민연금, 연금가입증명, 연금납부, 연금경력. (APICK MCP: National pension join, career, payment and tax certificates via phone approval)"
---

# APICK Pension Records

국민연금 가입·경력·납부·수령·공제 증명서와 가입 내역을 접수·조회합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-pension-records https://apick.app/mcp/pension-records \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `req_nps_join_history`, `get_nps_join_history`, `req_nps_deduction_cert`, `get_nps_deduction_cert`, `req_nps_career_history`, `get_nps_career_history` 외 20개.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `req_nps_join_history` — 국민연금 가입내역 조회 인증 요청
- `get_nps_join_history` — 국민연금 가입내역 조회 결과
- `req_nps_deduction_cert` — 국민연금 소득공제용 납부확인서 인증 요청
- `get_nps_deduction_cert` — 국민연금 소득공제용 납부확인서 결과
- `req_nps_career_history` — 국민연금 경력 이력 조회 인증 요청
- `get_nps_career_history` — 국민연금 경력 이력 조회 결과
- `req_nps_join_cert` — 국민연금 가입자 가입증명 발급 인증 요청
- `get_nps_join_cert` — 국민연금 가입자 가입증명 발급 결과
- `req_nps_career_cert` — 국민연금 연금산정용 가입내역 확인서 발급 인증 요청
- `get_nps_career_cert` — 국민연금 연금산정용 가입내역 확인서 발급 결과
- `req_nps_lump_sum_cert` — 국민연금 일시금 지급내역 발급 인증 요청
- `get_nps_lump_sum_cert` — 국민연금 일시금 지급내역 발급 결과
- `req_nps_rehabilitation_cert` — 국민연금 개인회생 신청용 확인서 발급 인증 요청
- `get_nps_rehabilitation_cert` — 국민연금 개인회생 신청용 확인서 발급 결과
- `req_nps_pension_tax_cert` — 국민연금 연금소득 원천징수영수증 발급 인증 요청
- `get_nps_pension_tax_cert` — 국민연금 연금소득 원천징수영수증 발급 결과
- `req_nps_pension_payment_cert` — 국민연금 수급증명서 재발급 인증 요청
- `get_nps_pension_payment_cert` — 국민연금 수급증명서 재발급 결과
- `req_nps_member_cert` — 국민연금 가입자증명서 발급 인증 요청
- `get_nps_member_cert` — 국민연금 가입자증명서 발급 결과
- `req_nps_paid_cert` — 국민연금보험료 납부확인서 발급 인증 요청
- `get_nps_paid_cert` — 국민연금보험료 납부확인서 발급 결과
- `req_nps_contribution_unpaid_cert` — 국민연금보험료 미납증명 발급 인증 요청
- `get_nps_contribution_unpaid_cert` — 국민연금보험료 미납증명 발급 결과
- `req_nps_bundle` — 국민연금 통합조회 인증 요청
- `get_nps_bundle` — 국민연금 통합조회 결과

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
