# APICK 서식 자동작성

**Generate a Korean business form (contract, certificate, application) from free-form text or....**

자유 문장 또는 정형 필드로 계약서·증명서·신고서 등 200종 서식을 만들어 파일로 돌려줍니다. form 에 서식 키(예: labor_contract_standard), text 에 자유 문장, data 에 정형 필드(이름·전화·주소·금액·날짜 등)를 넣습니다. data 가 text 보다 우선하며, 입력하지 않은 항목은 오류가 아니라 빈칸으로 출력됩니다. signature_image·stamp_image 로 서명·도장 그림을 서명란에 넣을 수 있습니다. 서식 키·필드 정의는 /rest/form_list·/rest/form_fields(무료)에서 확인할 수 있습니다. 실제 통용 양식을 확인 중인 준비중 서식(form_list 의 available=false)은 만들지 않고 FORM_PREPARING...

- Endpoint: `https://apick.app/mcp/form-document` (Streamable HTTP)
- Registry: `app.apick/form-document`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-form-document https://apick.app/mcp/form-document \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-form-document": {
      "url": "https://apick.app/mcp/form-document",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `form_document` | 서식 자동작성 | Generate a Korean business form (contract, certificate, application) from free-form text or explicit fields and return it as PDF, DOCX, HWPX, RTF, HTML, Markdown, TXT, JSON, or XLSX. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
