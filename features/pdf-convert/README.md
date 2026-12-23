# APICK PDF Convert

**Convert PDF, DOCX, HTML, JSON to Excel and images, merge PDFs.**

HWP→PDF, 문서·이미지 형식 변환, 파일→Markdown, PDF↔DOCX, PDF→이미지, HTML→PDF, JSON→엑셀, PDF 병합, Base64→이미지 변환.

- Endpoint: `https://apick.app/mcp/pdf-convert` (Streamable HTTP)
- Registry: `app.apick/pdf-convert`
- Tools: **10**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-pdf-convert https://apick.app/mcp/pdf-convert \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-pdf-convert": {
      "url": "https://apick.app/mcp/pdf-convert",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 10개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `pdf_to_docx` | PDF 파일 DOCX 변환 | Convert a PDF file to a DOCX (Word) file. PDF | read |
| `pdf_to_image` | PDF 파일 이미지 변환 | Convert each page of a PDF file to PNG images, returned as a ZIP archive. PDF | read |
| `pdf_merge` | PDF 파일 합치기 | Merge two PDF files into one. | read |
| `html_to_pdf` | HTML PDF 변환 | Render HTML code into a PDF file. HTML | read |
| `docx_to_pdf` | DOCX 파일을 PDF 파일로 변환 | Convert a DOCX (Word) file to a PDF file. DOCX | read |
| `hwp_to_pdf` | 한글(HWP) 파일을 PDF로 변환 | Convert a Hangul document (HWP, HWPX) to PDF. | read |
| `file_convert` | 파일 형식 변환 | Convert a file to another format. | read |
| `file_to_markdown` | 파일을 Markdown으로 변환 | Convert a document file to Markdown text. | read |
| `json_to_excel` | JSON 데이터 EXCEL 파일 변환 | Convert JSON data into an Excel (XLSX) file. JSON | read |
| `base64_to_image` | base64 이미지 변환 | Decode a base64-encoded image string back into an image file. base64 | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
