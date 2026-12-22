# APICK Vehicle History

**Korean vehicle flood and scrap history and highway toll unpaid checks.**

차량 침수·폐차 이력과 하이패스 미납 내역, 자동차등록원부 발급, 차량 소유자 일치·말소·검사유효 여부 판정을 제공합니다.

- Endpoint: `https://apick.app/mcp/vehicle-history` (Streamable HTTP)
- Registry: `app.apick/vehicle-history`
- Tools: **30**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-vehicle-history https://apick.app/mcp/vehicle-history \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-vehicle-history": {
      "url": "https://apick.app/mcp/vehicle-history",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 30개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `get_car_flooding` | 차량 침수차 여부 조회 | Check whether a Korean vehicle has a flood damage record, by VIN or license plate number. | read |
| `get_car_scrap` | 차량 폐차사고처리 여부 조회 | Check whether a Korean vehicle has a scrap/total-loss accident record, by VIN or license plate number. | read |
| `hipass_unpaid` | 하이패스 미납 여부 조회 | Check whether a Korean vehicle has unpaid expressway (Hi-pass) tolls by plate number. | read |
| `vehicle_flood_check` | 침수 이력 확인(예/아니오) | Check whether a Korean vehicle has an insured flood-damage record (yes/no). | read |
| `pkg_used_car_check` | 중고차 매입 점검 묶음(침수·리콜) | One-call used-car check for a Korean vehicle: insured flood-damage record and recall/free-inspection notices. | read |
| `pkg_vehicle_total_check` | 자동차 종합 조회 패키지 | One-call Korean vehicle check by plate number: flood record, scrap record, recall notices and unpaid expressway tolls. | read |
| `req_vehicle_history` | 차량 통합이력조회 인증 요청 | 차량 통합이력조회를 위한 본인 간편인증을 요청합니다. products 로 받을 항목을 고르면 고른 항목만 승인 한 번으로 실행하고, 고른 항목 단가의 합으로 과금합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_vehicle_history에... | action |
| `get_vehicle_history` | 차량 통합이력조회 결과 | req_vehicle_history | action |
| `req_vehicle_register_doc` | 자동차등록원부 조회 접수 | 자동차등록원부 조회를 접수합니다. 이용자 본인인증 없이 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. 접수 과금이 발생하므로 입력값을 사용자에게 확인한 뒤 호출하세요. 응답의 transactionId 를 저장하고 1~2분 뒤 get_vehicle_register_doc에 전달하세요. 같은 대상을 반복 접수하지 마세요. | action |
| `get_vehicle_register_doc` | 자동차등록원부 조회 결과 | req_vehicle_register_doc | action |
| `req_vehicle_owner_verify` | 차량 소유자 확인 접수 | 차량 소유자 확인을 접수합니다. 이용자 본인인증 없이 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. 접수 과금이 발생하므로 입력값을 사용자에게 확인한 뒤 호출하세요. 응답의 transactionId 를 저장하고 1~2분 뒤 get_vehicle_owner_verify에 전달하세요. 같은 대상을 반복 접수하지 마세요. | action |
| `get_vehicle_owner_verify` | 차량 소유자 확인 결과 | req_vehicle_owner_verify | action |
| `req_vehicle_status_check` | 차량 말소·검사유효 여부 확인 접수 | 차량 말소·검사유효 여부 확인을 접수합니다. 이용자 본인인증 없이 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. 접수 과금이 발생하므로 입력값을 사용자에게 확인한 뒤 호출하세요. 응답의 transactionId 를 저장하고 1~2분 뒤 get_vehicle_status_check에 전달하세요. 같은 대상을 반복 접수하지 마세요. | action |
| `get_vehicle_status_check` | 차량 말소·검사유효 여부 확인 결과 | req_vehicle_status_check | action |
| `req_vehicle_commercial_check` | 차량 영업용 여부 확인 접수 | 차량 영업용 여부 확인을 접수합니다. 이용자 본인인증 없이 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. 접수 과금이 발생하므로 입력값을 사용자에게 확인한 뒤 호출하세요. 응답의 transactionId 를 저장하고 1~2분 뒤 get_vehicle_commercial_check에 전달하세요. 같은 대상을 반복 접수하지 마세요. | action |
| `get_vehicle_commercial_check` | 차량 영업용 여부 확인 결과 | req_vehicle_commercial_check | action |
| `req_vehicle_vin_match` | 차량 차대번호 일치 확인 접수 | 차량 차대번호 일치 확인을 접수합니다. 이용자 본인인증 없이 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. 접수 과금이 발생하므로 입력값을 사용자에게 확인한 뒤 호출하세요. 응답의 transactionId 를 저장하고 1~2분 뒤 get_vehicle_vin_match에 전달하세요. 같은 대상을 반복 접수하지 마세요. | action |
| `get_vehicle_vin_match` | 차량 차대번호 일치 확인 결과 | req_vehicle_vin_match | action |
| `req_vehicle_inspection_due` | 차량 정기검사 만료 확인 접수 | 차량 정기검사 만료 확인을 접수합니다. 이용자 본인인증 없이 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. 접수 과금이 발생하므로 입력값을 사용자에게 확인한 뒤 호출하세요. 응답의 transactionId 를 저장하고 1~2분 뒤 get_vehicle_inspection_due에 전달하세요. 같은 대상을 반복 접수하지 마세요. | action |
| `get_vehicle_inspection_due` | 차량 정기검사 만료 확인 결과 | req_vehicle_inspection_due | action |
| `req_vehicle_lien_check` | 차량 압류·저당 여부 확인 인증 요청 | 차량 압류·저당 여부 확인을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_vehicle_lien_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_vehicle_lien_check` | 차량 압류·저당 여부 확인 결과 | req_vehicle_lien_check | action |
| `req_vehicle_tax_check` | 자동차세 체납 여부 확인 인증 요청 | 자동차세 체납 여부 확인을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_vehicle_tax_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_vehicle_tax_check` | 자동차세 체납 여부 확인 결과 | req_vehicle_tax_check | action |
| `req_vehicle_insurance_check` | 의무보험 가입 여부 확인 인증 요청 | 의무보험 가입 여부 확인을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_vehicle_insurance_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_vehicle_insurance_check` | 의무보험 가입 여부 확인 결과 | req_vehicle_insurance_check | action |
| `req_vehicle_tuning_check` | 튜닝 이력 확인 인증 요청 | 튜닝 이력 확인을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_vehicle_tuning_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_vehicle_tuning_check` | 튜닝 이력 확인 결과 | req_vehicle_tuning_check | action |
| `req_vehicle_total_loss_check` | 전손 처리 이력 확인 인증 요청 | 전손 처리 이력 확인을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_vehicle_total_loss_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_vehicle_total_loss_check` | 전손 처리 이력 확인 결과 | req_vehicle_total_loss_check | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
