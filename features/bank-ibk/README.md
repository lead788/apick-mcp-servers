# APICK IBK Accounts

**IBK account list, transactions and passbook lookups with user consent.**

기업은행 계좌목록·거래내역 등 본인 계좌 자료를 간편인증 동의를 받아 조회합니다.

- Endpoint: `https://apick.app/mcp/bank-ibk` (Streamable HTTP)
- Registry: `app.apick/bank-ibk`
- Tools: **24**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-bank-ibk https://apick.app/mcp/bank-ibk \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-bank-ibk": {
      "url": "https://apick.app/mcp/bank-ibk",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 24개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `req_ibk_account_list` | IBK기업은행 계좌목록 조회 인증 요청 | IBK | action |
| `get_ibk_account_list` | IBK기업은행 계좌목록 조회 결과 | req_ibk_account_list | action |
| `req_ibk_transaction_history` | IBK기업은행 계좌 거래내역 조회 인증 요청 | IBK | action |
| `get_ibk_transaction_history` | IBK기업은행 계좌 거래내역 조회 결과 | req_ibk_transaction_history | action |
| `req_ibk_biz_account_list` | IBK기업은행 기업 계좌목록 조회 인증 요청 | IBK | action |
| `get_ibk_biz_account_list` | IBK기업은행 기업 계좌목록 조회 결과 | req_ibk_biz_account_list | action |
| `req_ibk_biz_transaction_history` | IBK기업은행 기업 계좌 거래내역 조회 인증 요청 | IBK | action |
| `get_ibk_biz_transaction_history` | IBK기업은행 기업 계좌 거래내역 조회 결과 | req_ibk_biz_transaction_history | action |
| `req_ibk_account_detail` | IBK기업은행 계좌 상세내역 조회 인증 요청 | IBK | action |
| `get_ibk_account_detail` | IBK기업은행 계좌 상세내역 조회 결과 | req_ibk_account_detail | action |
| `req_ibk_biz_account_detail` | IBK기업은행 기업 계좌 상세내역 조회 인증 요청 | IBK | action |
| `get_ibk_biz_account_detail` | IBK기업은행 기업 계좌 상세내역 조회 결과 | req_ibk_biz_account_detail | action |
| `req_ibk_transfer_limit` | IBK기업은행 이체한도 조회 인증 요청 | IBK | action |
| `get_ibk_transfer_limit` | IBK기업은행 이체한도 조회 결과 | req_ibk_transfer_limit | action |
| `req_ibk_biz_transfer_limit` | IBK기업은행 기업 이체한도 조회 인증 요청 | IBK | action |
| `get_ibk_biz_transfer_limit` | IBK기업은행 기업 이체한도 조회 결과 | req_ibk_biz_transfer_limit | action |
| `req_ibk_passbook_copy` | IBK기업은행 통장사본 조회 인증 요청 | IBK | action |
| `get_ibk_passbook_copy` | IBK기업은행 통장사본 조회 결과 | req_ibk_passbook_copy | action |
| `req_ibk_biz_passbook_copy` | IBK기업은행 기업 통장사본 조회 인증 요청 | IBK | action |
| `get_ibk_biz_passbook_copy` | IBK기업은행 기업 통장사본 조회 결과 | req_ibk_biz_passbook_copy | action |
| `req_ibk_bank_bundle` | IBK기업은행 계좌·거래내역 통합조회 인증 요청 | IBK | action |
| `get_ibk_bank_bundle` | IBK기업은행 계좌·거래내역 통합조회 결과 | req_ibk_bank_bundle | action |
| `req_ibk_biz_bank_bundle` | IBK기업은행 기업 계좌·거래내역 통합조회 인증 요청 | IBK | action |
| `get_ibk_biz_bank_bundle` | IBK기업은행 기업 계좌·거래내역 통합조회 결과 | req_ibk_biz_bank_bundle | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
