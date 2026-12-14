# APICK 결제카드 판독(OCR)

**Read a credit or debit card photo and return the masked card number (first 6 and last 4 digits....**

신용·체크카드 사진에서 카드번호(첫 6자리·끝 4자리만 표시)·유효기간·소유자명을 읽습니다. 카드번호 원문은 응답하거나 저장하지 않습니다. 글자를 읽지 못했거나 카드번호를 찾지 못하면 차감하지 않습니다.

- Endpoint: `https://apick.app/mcp/payment-card-ocr` (Streamable HTTP)
- Registry: `app.apick/payment-card-ocr`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-payment-card-ocr https://apick.app/mcp/payment-card-ocr \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-payment-card-ocr": {
      "url": "https://apick.app/mcp/payment-card-ocr",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `payment_card_ocr` | 결제카드 판독(OCR) | Read a credit or debit card photo and return the masked card number (first 6 and last 4 digits only), expiry and cardholder name. The full card number is never returned or stored. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
