# APICK Hana Bank Accounts

**Hana Bank account list, transactions and passbook lookups with user consent.**

하나은행 계좌목록·거래내역 등 본인 계좌 자료를 간편인증 동의를 받아 조회합니다.

- Endpoint: `https://apick.app/mcp/bank-hana` (Streamable HTTP)
- Registry: `app.apick/bank-hana`
- Tools: **24**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-bank-hana https://apick.app/mcp/bank-hana \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-bank-hana": {
      "url": "https://apick.app/mcp/bank-hana",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 24개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `req_hana_account_list` | 하나은행 계좌목록 조회 인증 요청 | 하나은행 계좌목록 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_hana_account_list에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_hana_account_list` | 하나은행 계좌목록 조회 결과 | req_hana_account_list | action |
| `req_hana_transaction_history` | 하나은행 계좌 거래내역 조회 인증 요청 | 하나은행 계좌 거래내역 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_hana_transaction_history에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_hana_transaction_history` | 하나은행 계좌 거래내역 조회 결과 | req_hana_transaction_history | action |
| `req_hana_biz_account_list` | 하나은행 기업 계좌목록 조회 인증 요청 | 하나은행 기업 계좌목록 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_hana_biz_account_list에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_hana_biz_account_list` | 하나은행 기업 계좌목록 조회 결과 | req_hana_biz_account_list | action |
| `req_hana_biz_transaction_history` | 하나은행 기업 계좌 거래내역 조회 인증 요청 | 하나은행 기업 계좌 거래내역 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_hana_biz_transaction_history에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_hana_biz_transaction_history` | 하나은행 기업 계좌 거래내역 조회 결과 | req_hana_biz_transaction_history | action |
| `req_hana_account_detail` | 하나은행 계좌 상세정보 조회 인증 요청 | 하나은행 계좌 상세정보 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_hana_account_detail에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_hana_account_detail` | 하나은행 계좌 상세정보 조회 결과 | req_hana_account_detail | action |
| `req_hana_biz_account_detail` | 하나은행 기업 계좌 상세정보 조회 인증 요청 | 하나은행 기업 계좌 상세정보 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_hana_biz_account_detail에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_hana_biz_account_detail` | 하나은행 기업 계좌 상세정보 조회 결과 | req_hana_biz_account_detail | action |
| `req_hana_transfer_limit` | 하나은행 출금가능금액·이체한도 조회 인증 요청 | 하나은행 출금가능금액·이체한도 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_hana_transfer_limit에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_hana_transfer_limit` | 하나은행 출금가능금액·이체한도 조회 결과 | req_hana_transfer_limit | action |
| `req_hana_biz_transfer_limit` | 하나은행 기업 출금가능금액·이체한도 조회 인증 요청 | 하나은행 기업 출금가능금액·이체한도 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_hana_biz_transfer_limit에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_hana_biz_transfer_limit` | 하나은행 기업 출금가능금액·이체한도 조회 결과 | req_hana_biz_transfer_limit | action |
| `req_hana_passbook_copy` | 하나은행 통장사본 조회 인증 요청 | 하나은행 통장사본 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_hana_passbook_copy에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_hana_passbook_copy` | 하나은행 통장사본 조회 결과 | req_hana_passbook_copy | action |
| `req_hana_biz_passbook_copy` | 하나은행 기업 통장사본 조회 인증 요청 | 하나은행 기업 통장사본 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_hana_biz_passbook_copy에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_hana_biz_passbook_copy` | 하나은행 기업 통장사본 조회 결과 | req_hana_biz_passbook_copy | action |
| `req_hana_bank_bundle` | 하나은행 계좌·거래내역 통합조회 인증 요청 | 하나은행 계좌·거래내역 통합조회를 위한 본인 간편인증을 요청합니다. products 로 받을 항목을 고르면 고른 항목만 승인 한 번으로 실행하고, 고른 항목 단가의 합으로 과금합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_hana_bank_bundle에... | action |
| `get_hana_bank_bundle` | 하나은행 계좌·거래내역 통합조회 결과 | req_hana_bank_bundle | action |
| `req_hana_biz_bank_bundle` | 하나은행 기업 계좌·거래내역 통합조회 인증 요청 | 하나은행 기업 계좌·거래내역 통합조회를 위한 본인 간편인증을 요청합니다. products 로 받을 항목을 고르면 고른 항목만 승인 한 번으로 실행하고, 고른 항목 단가의 합으로 과금합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후... | action |
| `get_hana_biz_bank_bundle` | 하나은행 기업 계좌·거래내역 통합조회 결과 | req_hana_biz_bank_bundle | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
