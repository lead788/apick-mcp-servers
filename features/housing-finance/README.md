# APICK Housing Finance

**Korean housing loan, mortgage application and housing pension balance lookups.**

본인 인증 후 주택담보대출·주택자금 보증료 미환급금·주택연금 보증잔액·대출 진행단계·모기지론 신청결과를 조회합니다.

- Endpoint: `https://apick.app/mcp/housing-finance` (Streamable HTTP)
- Registry: `app.apick/housing-finance`
- Tools: **12**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-housing-finance https://apick.app/mcp/housing-finance \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-housing-finance": {
      "url": "https://apick.app/mcp/housing-finance",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 12개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `req_mortgage_loan` | 주택담보대출 조회 인증 요청 | 주택담보대출 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_mortgage_loan에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_mortgage_loan` | 주택담보대출 조회 결과 | req_mortgage_loan | action |
| `req_housing_refund_balance` | 주택자금대출 보증료 미환급금 조회 인증 요청 | 주택자금대출 보증료 미환급금 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_housing_refund_balance에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_housing_refund_balance` | 주택자금대출 보증료 미환급금 조회 결과 | req_housing_refund_balance | action |
| `req_housing_pension_balance` | 주택연금 보증잔액 조회 인증 요청 | 주택연금 보증잔액 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_housing_pension_balance에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_housing_pension_balance` | 주택연금 보증잔액 조회 결과 | req_housing_pension_balance | action |
| `req_housing_loan_stage` | 주택금융 대출진행단계 조회 인증 요청 | 주택금융 대출진행단계 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_housing_loan_stage에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_housing_loan_stage` | 주택금융 대출진행단계 조회 결과 | req_housing_loan_stage | action |
| `req_mortgage_application` | 모기지론 신청결과 조회 인증 요청 | 모기지론 신청결과 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_mortgage_application에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_mortgage_application` | 모기지론 신청결과 조회 결과 | req_mortgage_application | action |
| `req_housing_bundle` | 주택금융 통합조회 인증 요청 | 주택금융 통합조회를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_housing_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_housing_bundle` | 주택금융 통합조회 결과 | req_housing_bundle | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
