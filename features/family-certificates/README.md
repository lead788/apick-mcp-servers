# APICK Family Certificates

**Korean family relation certificates issued after the user approves on their phone.**

본인 간편인증 승인 후 기본증명서·가족관계증명서·혼인관계증명서·입양관계증명서(일반·상세)를 발급합니다.

- Endpoint: `https://apick.app/mcp/family-certificates` (Streamable HTTP)
- Registry: `app.apick/family-certificates`
- Tools: **22**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-family-certificates https://apick.app/mcp/family-certificates \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-family-certificates": {
      "url": "https://apick.app/mcp/family-certificates",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 22개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `req_family_cert_basic` | 기본증명서 발급 인증 요청 | 기본증명서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_family_cert_basic에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_family_cert_basic` | 기본증명서 발급 결과 | req_family_cert_basic | action |
| `req_family_cert_family` | 가족관계증명서 발급 인증 요청 | 가족관계증명서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_family_cert_family에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_family_cert_family` | 가족관계증명서 발급 결과 | req_family_cert_family | action |
| `req_family_cert_marriage` | 혼인관계증명서 발급 인증 요청 | 혼인관계증명서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_family_cert_marriage에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_family_cert_marriage` | 혼인관계증명서 발급 결과 | req_family_cert_marriage | action |
| `req_family_cert_basic_detail` | 기본증명서 상세 발급 인증 요청 | 기본증명서 상세 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_family_cert_basic_detail에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_family_cert_basic_detail` | 기본증명서 상세 발급 결과 | req_family_cert_basic_detail | action |
| `req_family_cert_family_detail` | 가족관계증명서 상세 발급 인증 요청 | 가족관계증명서 상세 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_family_cert_family_detail에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_family_cert_family_detail` | 가족관계증명서 상세 발급 결과 | req_family_cert_family_detail | action |
| `req_family_cert_marriage_detail` | 혼인관계증명서 상세 발급 인증 요청 | 혼인관계증명서 상세 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_family_cert_marriage_detail에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_family_cert_marriage_detail` | 혼인관계증명서 상세 발급 결과 | req_family_cert_marriage_detail | action |
| `req_family_cert_adoption` | 입양관계증명서 발급 인증 요청 | 입양관계증명서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_family_cert_adoption에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_family_cert_adoption` | 입양관계증명서 발급 결과 | req_family_cert_adoption | action |
| `req_family_cert_adoption_detail` | 입양관계증명서 상세 발급 인증 요청 | 입양관계증명서 상세 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_family_cert_adoption_detail에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_family_cert_adoption_detail` | 입양관계증명서 상세 발급 결과 | req_family_cert_adoption_detail | action |
| `req_family_cert_full_adoption` | 친양자입양관계증명서 발급 인증 요청 | 친양자입양관계증명서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_family_cert_full_adoption에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_family_cert_full_adoption` | 친양자입양관계증명서 발급 결과 | req_family_cert_full_adoption | action |
| `req_family_cert_full_adoption_detail` | 친양자입양관계증명서 상세 발급 인증 요청 | 친양자입양관계증명서 상세 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_family_cert_full_adoption_detail에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_family_cert_full_adoption_detail` | 친양자입양관계증명서 상세 발급 결과 | req_family_cert_full_adoption_detail | action |
| `req_family_cert_bundle` | 가족관계 증명서 통합발급 인증 요청 | 가족관계 증명서 통합발급을 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_family_cert_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동... | action |
| `get_family_cert_bundle` | 가족관계 증명서 통합발급 결과 | req_family_cert_bundle | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
