# APICK Driving Records

**Driver license records and traffic fine bundles via phone approval.**

운전면허 정보와 교통 범칙금·과태료 통합 내역을 접수·조회합니다.

- Endpoint: `https://apick.app/mcp/driving-records` (Streamable HTTP)
- Registry: `app.apick/driving-records`
- Tools: **44**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-driving-records https://apick.app/mcp/driving-records \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-driving-records": {
      "url": "https://apick.app/mcp/driving-records",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 44개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `req_driving_license` | 운전면허 조회 인증 요청 | 운전면허 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_driving_license에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_driving_license` | 운전면허 조회 결과 | req_driving_license | action |
| `req_driving_license_valid` | 운전면허 유효 확인 인증 요청 | 운전면허 유효 확인을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_driving_license_valid에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_driving_license_valid` | 운전면허 유효 확인 결과 | req_driving_license_valid | action |
| `req_efine_bundle` | 교통민원 통합조회 인증 요청 | 교통민원 통합조회를 위한 본인 간편인증을 요청합니다. products 로 조회할 상품을 고르면 고른 상품만 승인 한 번으로 실행하고, 단가는 고른 상품 단가의 합입니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_efine_bundle에 transactionId를... | action |
| `get_efine_bundle` | 교통민원 통합조회 결과 | req_efine_bundle | action |
| `req_efine_license_info` | 운전면허 보유·상태 조회 인증 요청 | 운전면허 보유·상태 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_efine_license_info에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_efine_license_info` | 운전면허 보유·상태 조회 결과 | req_efine_license_info | action |
| `req_efine_penalty_points` | 운전면허 벌점 조회 인증 요청 | 운전면허 벌점 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_efine_penalty_points에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_efine_penalty_points` | 운전면허 벌점 조회 결과 | req_efine_penalty_points | action |
| `req_efine_license_suspension` | 운전면허 정지기간 조회 인증 요청 | 운전면허 정지기간 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_efine_license_suspension에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_efine_license_suspension` | 운전면허 정지기간 조회 결과 | req_efine_license_suspension | action |
| `req_efine_license_incapacity` | 운전면허 결격기간 조회 인증 요청 | 운전면허 결격기간 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_efine_license_incapacity에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_efine_license_incapacity` | 운전면허 결격기간 조회 결과 | req_efine_license_incapacity | action |
| `req_efine_international_license` | 국제운전면허 발급 조회 인증 요청 | 국제운전면허 발급 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_efine_international_license에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_efine_international_license` | 국제운전면허 발급 조회 결과 | req_efine_international_license | action |
| `req_efine_muin_list` | 무인단속내역 조회 인증 요청 | 무인단속내역 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_efine_muin_list에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_efine_muin_list` | 무인단속내역 조회 결과 | req_efine_muin_list | action |
| `req_efine_fine_unpaid` | 교통 미납과태료 조회 인증 요청 | 교통 미납과태료 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_efine_fine_unpaid에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_efine_fine_unpaid` | 교통 미납과태료 조회 결과 | req_efine_fine_unpaid | action |
| `req_efine_fine_paid` | 교통 기납과태료 조회 인증 요청 | 교통 기납과태료 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_efine_fine_paid에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_efine_fine_paid` | 교통 기납과태료 조회 결과 | req_efine_fine_paid | action |
| `req_efine_penalty_unpaid` | 교통 미납범칙금 조회 인증 요청 | 교통 미납범칙금 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_efine_penalty_unpaid에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_efine_penalty_unpaid` | 교통 미납범칙금 조회 결과 | req_efine_penalty_unpaid | action |
| `req_efine_penalty_paid` | 교통 기납범칙금 조회 인증 요청 | 교통 기납범칙금 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_efine_penalty_paid에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_efine_penalty_paid` | 교통 기납범칙금 조회 결과 | req_efine_penalty_paid | action |
| `req_efine_violation_check` | 교통법규 위반 사실확인 요청 조회 인증 요청 | 교통법규 위반 사실확인 요청 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_efine_violation_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_efine_violation_check` | 교통법규 위반 사실확인 요청 조회 결과 | req_efine_violation_check | action |
| `req_efine_accident_confirm` | 교통사고 사실확인원 대상 조회 인증 요청 | 교통사고 사실확인원 대상 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_efine_accident_confirm에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_efine_accident_confirm` | 교통사고 사실확인원 대상 조회 결과 | req_efine_accident_confirm | action |
| `req_police_penalty` | 기납 과태료·범칙금 조회 인증 요청 | 기납 과태료·범칙금 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_police_penalty에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_police_penalty` | 기납 과태료·범칙금 조회 결과 | req_police_penalty | action |
| `req_accident_free_7y` | 7년 무사고 조회 인증 요청 | 7 | action |
| `get_accident_free_7y` | 7년 무사고 조회 결과 | req_accident_free_7y | action |
| `req_driver_career_cert` | 운전경력증명서 발급 인증 요청 | 운전경력증명서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_driver_career_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_driver_career_cert` | 운전경력증명서 발급 결과 | req_driver_career_cert | action |
| `req_license_bundle` | 운전·차량 행정 통합조회 인증 요청 | 운전·차량 행정 통합조회를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_license_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동... | action |
| `get_license_bundle` | 운전·차량 행정 통합조회 결과 | req_license_bundle | action |
| `req_pkg_driver_hiring_check` | 운전직 채용 패키지 인증 요청 | 운전직 채용 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_driver_hiring_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나... | action |
| `get_pkg_driver_hiring_check` | 운전직 채용 패키지 결과 | req_pkg_driver_hiring_check | action |
| `req_pkg_traffic_accident_check` | 교통사고 처리 패키지 인증 요청 | 교통사고 처리 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_traffic_accident_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을... | action |
| `get_pkg_traffic_accident_check` | 교통사고 처리 패키지 결과 | req_pkg_traffic_accident_check | action |
| `req_pkg_rental_eligibility_check` | 대여 자격 확인 패키지 인증 요청 | 대여 자격 확인 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_rental_eligibility_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을... | action |
| `get_pkg_rental_eligibility_check` | 대여 자격 확인 패키지 결과 | req_pkg_rental_eligibility_check | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
