# APICK Document OCR

**General text OCR, business registration document OCR and card photo OCR.**

이미지 문자 인식, 사업자 서류 판독, 결제카드 사진 판독(번호 일부 가림).

- Endpoint: `https://apick.app/mcp/document-ocr` (Streamable HTTP)
- Registry: `app.apick/document-ocr`
- Tools: **6**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-document-ocr https://apick.app/mcp/document-ocr \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-document-ocr": {
      "url": "https://apick.app/mcp/document-ocr",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 6개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `ocr` | 이미지 텍스트 추출(OCR) | Extract text from an image file (OCR). | read |
| `business_doc_ocr` | 사업자 서류 판독(OCR) | Read a Korean business registration certificate, e-commerce (mail-order) business registration certificate, corporate registry certificate or seal certificate image and return each field (registration number,... | read |
| `payment_card_ocr` | 결제카드 판독(OCR) | Read a credit or debit card photo and return the masked card number (first 6 and last 4 digits only), expiry and cardholder name. The full card number is never returned or stored. | read |
| `doc_struct` | 문서 정형화 추출 | Turn an unstructured document into structured data. | action |
| `business_doc_valid` | 사업자 서류 유효 확인 | Check a business document OCR text parses and passes registration-number checks. | read |
| `doc_struct_ready` | 문서 구조화 준비 확인 | Check whether a document text can be structured into a JSON schema. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
