# APICK Woori Bank Accounts

**Woori Bank account list, transactions and passbook lookups with user consent.**

우리은행 계좌목록·거래내역 등 본인 계좌 자료를 간편인증 동의를 받아 조회합니다.

- Endpoint: `https://apick.app/mcp/bank-woori` (Streamable HTTP)
- Registry: `app.apick/bank-woori`
- Tools: **16**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-bank-woori https://apick.app/mcp/bank-woori \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-bank-woori": {
      "url": "https://apick.app/mcp/bank-woori",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 16개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `req_woori_biz_transfer_limit` | 우리은행 기업 이체한도 조회 인증 요청 | 우리은행 기업 이체한도 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_woori_biz_transfer_limit에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_woori_biz_transfer_limit` | 우리은행 기업 이체한도 조회 결과 | req_woori_biz_transfer_limit | action |
| `req_woori_biz_account_list` | 우리은행 기업 계좌목록 조회 인증 요청 | 우리은행 기업 계좌목록 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_woori_biz_account_list에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_woori_biz_account_list` | 우리은행 기업 계좌목록 조회 결과 | req_woori_biz_account_list | action |
| `req_woori_biz_transaction_history` | 우리은행 기업 계좌 거래내역 조회 인증 요청 | 우리은행 기업 계좌 거래내역 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_woori_biz_transaction_history에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_woori_biz_transaction_history` | 우리은행 기업 계좌 거래내역 조회 결과 | req_woori_biz_transaction_history | action |
| `req_woori_biz_account_detail` | 우리은행 기업 계좌상세 조회 인증 요청 | 우리은행 기업 계좌상세 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_woori_biz_account_detail에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_woori_biz_account_detail` | 우리은행 기업 계좌상세 조회 결과 | req_woori_biz_account_detail | action |
| `req_woori_biz_passbook_copy` | 우리은행 기업 통장사본 조회 인증 요청 | 우리은행 기업 통장사본 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_woori_biz_passbook_copy에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_woori_biz_passbook_copy` | 우리은행 기업 통장사본 조회 결과 | req_woori_biz_passbook_copy | action |
| `req_woori_biz_foreign_account_list` | 우리은행 기업 외화계좌 조회 인증 요청 | 우리은행 기업 외화계좌 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_woori_biz_foreign_account_list에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_woori_biz_foreign_account_list` | 우리은행 기업 외화계좌 조회 결과 | req_woori_biz_foreign_account_list | action |
| `req_woori_biz_loan_account_list` | 우리은행 기업 대출계좌 조회 인증 요청 | 우리은행 기업 대출계좌 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_woori_biz_loan_account_list에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_woori_biz_loan_account_list` | 우리은행 기업 대출계좌 조회 결과 | req_woori_biz_loan_account_list | action |
| `req_woori_biz_bank_bundle` | 우리은행 기업 계좌·거래내역 통합조회 인증 요청 | 우리은행 기업 계좌·거래내역 통합조회를 위한 본인 간편인증을 요청합니다. products 로 받을 항목을 고르면 고른 항목만 승인 한 번으로 실행하고, 고른 항목 단가의 합으로 과금합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후... | action |
| `get_woori_biz_bank_bundle` | 우리은행 기업 계좌·거래내역 통합조회 결과 | req_woori_biz_bank_bundle | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
