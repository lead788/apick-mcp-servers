# APICK ID Card Verify

**Verify Korean resident ID, driver license, passport and alien registration authenticity.**

주민등록증·운전면허증·여권·외국인등록증 진위를 정보 입력 또는 신분증 이미지로 확인합니다.

- Endpoint: `https://apick.app/mcp/id-card-verify` (Streamable HTTP)
- Registry: `app.apick/id-card-verify`
- Tools: **10**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-id-card-verify https://apick.app/mcp/id-card-verify \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-id-card-verify": {
      "url": "https://apick.app/mcp/id-card-verify",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 10개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `identi_card1` | [Text] 주민등록증 진위 확인 | Verify the authenticity of a Korean resident registration card (jumin-deungnokjeung) using text input. | read |
| `identi_card2` | [Text] 운전면허증 진위 확인 | Check Korean driver license number and personal details. ghost_num is optional: when sent (6 letters/digits), the match decision also covers the printed ghost(serial) number. | read |
| `identi_card3` | [Text] 여권 진위 확인 | Verify the authenticity of a Korean passport using text input. | read |
| `identi_card4` | [Text] 주민등록등본 진위 확인 | Verify the authenticity of a Korean resident registration certificate (jumin-deungnok-deungbon) using text input. | read |
| `identi_card5` | [Text] 외국인등록증 진위 확인 | Verify the authenticity of a Korean alien registration card (residence card) using text input. | read |
| `identi_card_image1` | [Image/PDF] 주민등록증 진위 확인 | Verify the authenticity of a Korean resident registration card from an image or PDF file. | read |
| `identi_card_image2` | [Image/PDF] 운전면허증 진위 확인 | Verify the authenticity of a Korean driver license from an image or PDF file. The ghost(serial) number read from the card is also checked against the official record. | read |
| `identi_card_image3` | [Image/PDF] 여권 진위 확인 | Verify the authenticity of a Korean passport from an image or PDF file. | read |
| `identi_card_image4` | [Image/PDF] 주민등록등본 진위 확인 | Verify the authenticity of a Korean resident registration certificate from an image or PDF file. | read |
| `identi_card_image5` | [Image/PDF] 외국인등록증 진위 확인 | Verify the authenticity of a Korean alien registration card (residence card) from an image or PDF file. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
