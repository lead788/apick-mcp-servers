# APICK Document Writer

**Create, edit, review and download documents with AI writing assistance and workflows.**

문서 작성·수정·AI 작성·검토·첨부·PDF 다운로드와 단계형 작성 워크플로.

- Endpoint: `https://apick.app/mcp/document-writer` (Streamable HTTP)
- Registry: `app.apick/document-writer`
- Tools: **26**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-document-writer https://apick.app/mcp/document-writer \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-document-writer": {
      "url": "https://apick.app/mcp/document-writer",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 26개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `document_create` | 문서 만들기 | 빈 문서 또는 양식으로 새 문서를 만들고 문서함에 저장합니다. 무료. | action |
| `document_list` | 내 문서 목록 | 보관 중인 내 문서 목록과 보관기한을 확인합니다. 무료. | read |
| `document_get` | 내 문서 열기 | 저장한 문서의 제목·본문·버전을 확인합니다. 무료. | read |
| `document_update` | 문서 수정 | 편집한 문서를 저장합니다. 다른 곳에서 수정되었다면 충돌을 알려 줍니다. 무료. | action |
| `document_delete` | 문서 삭제 | 내 문서와 다운로드 파일을 삭제합니다. 삭제한 문서는 복구할 수 없습니다. 무료. | action |
| `document_ai_write` | AI 문서 작성 | 에이픽에이전트로 문서 초안·양식 채우기·선택 문장 수정을 제안받습니다. 성공한 요청당 20P. | action |
| `document_quote` | 문서 다운로드 견적 | 현재 내용의 DOCX 다운로드 가격과 무료 재다운로드 여부를 확인합니다. 무료. | read |
| `document_download` | 문서 DOCX 다운로드 | 편집한 문서를 DOCX로 받습니다. 같은 문서의 구매한 내용은 보관기간 내 재다운로드가 무료입니다. 최초 100P, 같은 내용 재다운로드 무료. | action |
| `document_quota` | 문서 AI 이용 기준 | 웹 무료 체험과 공개 API의 AI 이용 기준을 확인합니다. 무료. | read |
| `document_template` | 서식·판본 불러오기 | 서식과 선택한 판본의 편집 문서를 불러옵니다. 무료. | read |
| `document_templates` | 핵심 문서 작성 기준 | 핵심 서식의 목적·말투·필수 항목·작성 기준을 검색합니다. 무료. | read |
| `document_assist` | 문서 작성 보조 | 입력 근거에 따른 항목 채우기·선택 문장 수정·서식 추천을 제안받습니다. 성공한 요청당 20P. | action |
| `document_review` | 문서 검토 | 문서의 입력 오류와 확인할 문장을 검토합니다. 외부 사실은 공식 자료로 한 번 더 확인하세요. 성공한 요청당 20P. | action |
| `document_attachment_list` | 문서 첨부 목록 | 내 문서의 첨부 목록을 확인합니다. 무료. | read |
| `document_attachment_add` | 문서 첨부 추가 | 내 문서에 파일을 추가합니다. 문서당 5개, 파일당 10MB입니다. 무료. | action |
| `document_attachment_remove` | 문서 첨부 삭제 | 내 문서의 지정 첨부를 삭제합니다. 무료. | action |
| `document_download_bundle` | 문서·첨부 ZIP 다운로드 | DOCX | action |
| `document_download_pdf` | 문서 PDF 다운로드 | 현재 문서를 PDF로 받습니다. 기존 문서 구매 권리를 사용합니다. 최초 100P, 같은 내용 재다운로드 무료. | action |
| `document_workflow_quote` | 문서 작성 단계 견적 | 문서 분석 한 단계의 총 견적을 확인합니다. 추가 단계와 다운로드는 별도입니다. 무료. | read |
| `document_workflow_start` | 대화 문서 작성 시작 | 최대 포인트 한도 내에서 문서 분석 작업을 접수합니다. 작업 ID로 결과를 조회합니다. 견적 승인 후 작성 20P · 첨부 대조 파일당 20P. | action |
| `document_workflow_get` | 문서 작성 상태 | 내 문서 작업의 상태·확인 질문·초안·검증 결과를 조회합니다. 무료. | read |
| `document_workflow_answer` | 문서 작성 추가 답변 | 확인 질문에 답변하여 다음 단계를 접수합니다. 새 견적과 최대 포인트가 필요합니다. 견적 승인 후 작성 20P. | action |
| `document_workflow_apply` | 문서 초안 저장 | 작업에서 제안한 초안을 내 문서함에 저장합니다. 무료. | action |
| `document_workflow_cancel` | 문서 작성 취소 | 미완료 작업을 취소하고 예약 포인트를 반환합니다. 무료. | action |
| `document_verify` | 문서 자료·규칙 검증 | 저장된 문서를 입력 근거 및 필수 항목·계산 규칙과 대조합니다. 확인 불가를 구분합니다. 무료. | action |
| `document_finalize` | 문서 완성본 확정 | 현재 버전의 검증에서 차단 항목이 없을 때만 완성본으로 확정합니다. 무료. | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
