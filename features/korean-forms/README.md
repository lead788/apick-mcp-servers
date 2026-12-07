# APICK Korean Forms

**Korean official form catalog, preview, AI auto-fill and PDF generation.**

한국 서식(계약서·신청서 등) 목록·항목·미리보기, AI 자동 채우기, 문서 생성.

- Endpoint: `https://apick.app/mcp/korean-forms` (Streamable HTTP)
- Registry: `app.apick/korean-forms`
- Tools: **6**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-korean-forms https://apick.app/mcp/korean-forms \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-korean-forms": {
      "url": "https://apick.app/mcp/korean-forms",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 6개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `form_list` | 서식 목록 | List the Korean form documents that form_document can generate, with category, purpose, field counts, and availability status (free, no charge). | read |
| `form_fields` | 서식 필드 정의 | Show the input fields of one Korean form document: key, label, type, required, example (free, no charge). | read |
| `form_preview` | 서식 인식 미리보기 | Preview how a Korean form would be filled from free-form text or explicit fields without generating a file (free, no charge). | read |
| `form_document` | 서식 자동작성 | Generate a Korean business form (contract, certificate, application) from free-form text or explicit fields and return it as PDF, DOCX, HWPX, RTF, HTML, Markdown, TXT, JSON, or XLSX. | read |
| `form_bundle` | 서식 묶음 ZIP | Generate up to 10 Korean forms in one call and return a single ZIP with the documents and an index file. | read |
| `form_ai_fill` | 서식 AI 채우기 | Read a plain-language description of a situation and fill the fields of one Korean form document, returning the values only (no file). | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
