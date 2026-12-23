# APICK 파일 형식 변환

**Convert a file to another format..**

한글(HWP·HWPX), 워드, 엑셀, PPT, PDF, 이메일(EML·MSG), 전자책, 이미지(HEIC·PSD·SVG 등), 자막, 지도 데이터, 도면, 글꼴, 3D 파일을 to 에 적은 형식으로 바꿉니다. 결과가 여러 개면 ZIP 으로 돌려줍니다. PDF 를 DOCX·이미지로 바꿀 때는 pdf_to_docx·pdf_to_image 를 씁니다. 실패는 과금하지 않습니다.

- Endpoint: `https://apick.app/mcp/file-convert` (Streamable HTTP)
- Registry: `app.apick/file-convert`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-file-convert https://apick.app/mcp/file-convert \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-file-convert": {
      "url": "https://apick.app/mcp/file-convert",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `file_convert` | 파일 형식 변환 | Convert a file to another format. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
