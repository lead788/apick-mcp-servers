# APICK 사업자 서류 유효 확인

**Check a business document OCR text parses and passes registration-number checks..**

사업자등록증 등 사업자 서류 OCR 텍스트를 판독해 등록번호 형식·검증숫자를 검사하고 예/아니오로 답합니다. 거래처 등록·온보딩 검증에 씁니다. 서류를 판독해 검사했으면 과금됩니다. 종류를 찾지 못하거나 핵심 항목이 없으면 과금되지 않습니다.

- Endpoint: `https://apick.app/mcp/business-doc-valid` (Streamable HTTP)
- Registry: `app.apick/business-doc-valid`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-business-doc-valid https://apick.app/mcp/business-doc-valid \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-business-doc-valid": {
      "url": "https://apick.app/mcp/business-doc-valid",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `business_doc_valid` | 사업자 서류 유효 확인 | Check a business document OCR text parses and passes registration-number checks. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
