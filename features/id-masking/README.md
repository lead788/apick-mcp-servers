# APICK ID Masking

**Mask resident registration numbers and personal data on Korean ID document images.**

신분증 이미지의 주민등록번호 뒷자리와 개인정보를 가려 주고 실명 대조(name_rrn_auth)를 제공합니다.

- Endpoint: `https://apick.app/mcp/id-masking` (Streamable HTTP)
- Registry: `app.apick/id-masking`
- Tools: **6**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-id-masking https://apick.app/mcp/id-masking \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-id-masking": {
      "url": "https://apick.app/mcp/id-masking",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 6개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `hide_rrn` | 개인정보 마스킹(주민등록번호) | Mask resident registration numbers found in an image and return the masked image. | read |
| `identity_document_residence_card` | 외국인등록증 개인정보 마스킹 | Extract key fields from a Korean residence card, permanent resident card, or overseas Korean resident card image and mask the last 6 digits of the registration or domestic residence report number. | read |
| `identity_document_passport` | 여권 개인정보 마스킹 | Extract key fields from a passport image and mask the passport number and MRZ area. | read |
| `identity_document_id_card` | 주민등록증 개인정보 마스킹 | Extract key fields from a Korean resident registration card image and mask the last 6 digits of the RRN. | read |
| `identity_document_driver_license` | 운전면허증 개인정보 마스킹 | Extract key fields from a Korean driver license image and mask the last 6 digits of the RRN. | read |
| `name_rrn_auth` | 성명/주민등록번호 실명확인 | Verify that a Korean name and resident registration number (RRN) match a real registered person. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
