# APICK 문서 정형화 추출

**Turn an unstructured document into structured data..**

문서 파일(file_base64 + filename) 또는 원문 텍스트(text)를 보내면 정형화된 JSON·XML·Markdown 과 스키마 설명 JSON 을 돌려줍니다. 지원 형식: pdf·docx·doc·hwp·hwpx·xlsx·xls·pptx·ppt·odt·ods·odp·rtf·txt·md·csv·html·json·xml·eml·msg·epub·fb2·mht·yaml·toml·jsonl·jpg·png·webp·gif·tiff. output_format 으로 json(기본)·xml·markdown·all 을 고르고, schema_hint 로 원하는 항목 모양을 알려줄 수 있습니다. 스캔 PDF 와 사진(jpg·png·webp·gif·tiff)은 그림 속 글자를 읽어 정형화합니다(그림으로 된 쪽은...

- Endpoint: `https://apick.app/mcp/doc-struct` (Streamable HTTP)
- Registry: `app.apick/doc-struct`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-doc-struct https://apick.app/mcp/doc-struct \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-doc-struct": {
      "url": "https://apick.app/mcp/doc-struct",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `doc_struct` | 문서 정형화 추출 | Turn an unstructured document into structured data. | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
