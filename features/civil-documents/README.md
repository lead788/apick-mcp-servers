# APICK Civil Documents

**Korean resident registration copies and other civil documents issued after user approval.**

본인 인증 후 주민등록표 등본·초본, 병적증명서, 출입국 사실증명, 여권 발급 상태, 주정차 과태료 대상, 자격·확인서 진위, 전기·상수도 요금 등 민원서류를 발급·조회합니다.

- Endpoint: `https://apick.app/mcp/civil-documents` (Streamable HTTP)
- Registry: `app.apick/civil-documents`
- Tools: **24**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-civil-documents https://apick.app/mcp/civil-documents \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-civil-documents": {
      "url": "https://apick.app/mcp/civil-documents",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 24개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `req_resident_registration` | 주민등록표등본 발급 인증 요청 | 주민등록표등본 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_resident_registration에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_resident_registration` | 주민등록표등본 발급 결과 | req_resident_registration | action |
| `req_resident_registration_cho` | 주민등록표초본 발급 인증 요청 | 주민등록표초본 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_resident_registration_cho에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_resident_registration_cho` | 주민등록표초본 발급 결과 | req_resident_registration_cho | action |
| `req_military_service_cert` | 병적증명서 발급 인증 요청 | 병적증명서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_military_service_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_military_service_cert` | 병적증명서 발급 결과 | req_military_service_cert | action |
| `req_immigration_fact_cert` | 출입국에 관한 사실증명 발급 인증 요청 | 출입국에 관한 사실증명 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_immigration_fact_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_immigration_fact_cert` | 출입국에 관한 사실증명 발급 결과 | req_immigration_fact_cert | action |
| `req_passport_status` | 여권 발급 상태 조회 인증 요청 | 여권 발급 상태 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_passport_status에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_passport_status` | 여권 발급 상태 조회 결과 | req_passport_status | action |
| `req_passport_history` | 여권 발급 이력 조회 인증 요청 | 여권 발급 이력 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_passport_history에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_passport_history` | 여권 발급 이력 조회 결과 | req_passport_history | action |
| `req_parking_fine_target` | 주정차 과태료 납부 대상 확인 인증 요청 | 주정차 과태료 납부 대상 확인을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_parking_fine_target에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_parking_fine_target` | 주정차 과태료 납부 대상 확인 결과 | req_parking_fine_target | action |
| `req_tech_cert_verify` | 국가기술자격증 진위확인 인증 요청 | 국가기술자격증 진위확인을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_tech_cert_verify에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_tech_cert_verify` | 국가기술자격증 진위확인 결과 | req_tech_cert_verify | action |
| `req_confirm_verify` | 자격 확인서 진위확인 인증 요청 | 자격 확인서 진위확인을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_confirm_verify에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_confirm_verify` | 자격 확인서 진위확인 결과 | req_confirm_verify | action |
| `req_power_bill` | 전기요금 납부내역 조회 인증 요청 | 전기요금 납부내역 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_power_bill에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_power_bill` | 전기요금 납부내역 조회 결과 | req_power_bill | action |
| `req_gwangju_water_bill` | 광주 상수도요금 전자고지 신청 결과 조회 인증 요청 | 광주 상수도요금 전자고지 신청 결과 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_gwangju_water_bill에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_gwangju_water_bill` | 광주 상수도요금 전자고지 신청 결과 조회 결과 | req_gwangju_water_bill | action |
| `req_gov24_bundle` | 민원서류 통합조회 인증 요청 | 민원서류 통합조회를 위한 본인 간편인증을 요청합니다. products 로 받을 항목을 고르면 고른 항목만 승인 한 번으로 실행하고, 고른 항목 단가의 합으로 과금합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_gov24_bundle에 transactionId를... | action |
| `get_gov24_bundle` | 민원서류 통합조회 결과 | req_gov24_bundle | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
