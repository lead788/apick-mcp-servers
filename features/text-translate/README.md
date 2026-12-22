# APICK 텍스트 번역

**Translate text between Korean, English, Japanese, Chinese, and Vietnamese..**

한국어·영어·일본어·중국어·베트남어 사이에서 텍스트를 번역합니다. 해외 거래처 메일·상품 설명·계약 요약의 초안 작성에 씁니다. 번역문을 만들면 과금됩니다. 입력이 비었거나 지원하지 않는 언어이면 과금되지 않습니다.

- Endpoint: `https://apick.app/mcp/text-translate` (Streamable HTTP)
- Registry: `app.apick/text-translate`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-text-translate https://apick.app/mcp/text-translate \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-text-translate": {
      "url": "https://apick.app/mcp/text-translate",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `text_translate` | 텍스트 번역 | Translate text between Korean, English, Japanese, Chinese, and Vietnamese. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
