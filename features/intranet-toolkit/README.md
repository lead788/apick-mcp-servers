# APICK Intranet Toolkit

**Intranet tools: HWP and Office to PDF, forms, drafting, summary, translation, masking.**

사내 인트라넷·그룹웨어 개발 필수 도구. 한글·워드 문서 변환, 서식 작성, 전자문서 초안·검토, 회의 음성 기록, 요약·번역, 개인정보 가림을 연결합니다.

- Endpoint: `https://apick.app/mcp/intranet-toolkit` (Streamable HTTP)
- Registry: `app.apick/intranet-toolkit`
- Tools: **33**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-intranet-toolkit https://apick.app/mcp/intranet-toolkit \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-intranet-toolkit": {
      "url": "https://apick.app/mcp/intranet-toolkit",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 33개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `hwp_to_pdf` | 한글(HWP) 파일을 PDF로 변환 | Convert a Hangul document (HWP, HWPX) to PDF. | read |
| `docx_to_pdf` | DOCX 파일을 PDF 파일로 변환 | Convert a DOCX (Word) file to a PDF file. DOCX | read |
| `file_convert` | 파일 형식 변환 | Convert a file to another format. | read |
| `pdf_to_image` | PDF 파일 이미지 변환 | Convert each page of a PDF file to PNG images, returned as a ZIP archive. PDF | read |
| `pdf_merge` | PDF 파일 합치기 | Merge two PDF files into one. | read |
| `pdf_to_docx` | PDF 파일 DOCX 변환 | Convert a PDF file to a DOCX (Word) file. PDF | read |
| `file_to_markdown` | 파일을 Markdown으로 변환 | Convert a document file to Markdown text. | read |
| `doc_struct` | 문서 정형화 추출 | Turn an unstructured document into structured data. | action |
| `text_embedding` | 텍스트 임베딩 벡터 | Create embedding vectors for up to 32 texts for search and similarity. | read |
| `form_list` | 서식 목록 | List the Korean form documents that form_document can generate, with category, purpose, field counts, and availability status (free, no charge). | read |
| `form_fields` | 서식 필드 정의 | Show the input fields of one Korean form document: key, label, type, required, example (free, no charge). | read |
| `form_preview` | 서식 인식 미리보기 | Preview how a Korean form would be filled from free-form text or explicit fields without generating a file (free, no charge). | read |
| `form_document` | 서식 자동작성 | Generate a Korean business form (contract, certificate, application) from free-form text or explicit fields and return it as PDF, DOCX, HWPX, RTF, HTML, Markdown, TXT, JSON, or XLSX. | read |
| `form_ai_fill` | 서식 AI 채우기 | Read a plain-language description of a situation and fill the fields of one Korean form document, returning the values only (no file). | read |
| `document_templates` | 핵심 문서 작성 기준 | 핵심 서식의 목적·말투·필수 항목·작성 기준을 검색합니다. 무료. | read |
| `document_template` | 서식·판본 불러오기 | 서식과 선택한 판본의 편집 문서를 불러옵니다. 무료. | read |
| `document_create` | 문서 만들기 | 빈 문서 또는 양식으로 새 문서를 만들고 문서함에 저장합니다. 무료. | action |
| `document_get` | 내 문서 열기 | 저장한 문서의 제목·본문·버전을 확인합니다. 무료. | read |
| `document_list` | 내 문서 목록 | 보관 중인 내 문서 목록과 보관기한을 확인합니다. 무료. | read |
| `document_update` | 문서 수정 | 편집한 문서를 저장합니다. 다른 곳에서 수정되었다면 충돌을 알려 줍니다. 무료. | action |
| `document_ai_write` | AI 문서 작성 | 에이픽에이전트로 문서 초안·양식 채우기·선택 문장 수정을 제안받습니다. 성공한 요청당 20P. | action |
| `document_review` | 문서 검토 | 문서의 입력 오류와 확인할 문장을 검토합니다. 외부 사실은 공식 자료로 한 번 더 확인하세요. 성공한 요청당 20P. | action |
| `document_finalize` | 문서 완성본 확정 | 현재 버전의 검증에서 차단 항목이 없을 때만 완성본으로 확정합니다. 무료. | action |
| `document_download_pdf` | 문서 PDF 다운로드 | 현재 문서를 PDF로 받습니다. 기존 문서 구매 권리를 사용합니다. 최초 100P, 같은 내용 재다운로드 무료. | action |
| `stt` | 오디오 텍스트 변환(STT) | Convert a speech audio file to text (STT). | read |
| `text_summary` | 텍스트 요약 AI | Summarize a long text (up to 100,000 characters) into a concise Korean summary. | read |
| `text_polish` | 텍스트 다듬기 AI | Polish a text (up to 100,000 characters) by fixing grammar, spelling, and awkward phrasing. | read |
| `text_translate` | 텍스트 번역 | Translate text between Korean, English, Japanese, Chinese, and Vietnamese. | read |
| `llm_chat` | LLM 채팅 | Send a chat request to a selected LLM model and receive the assistant reply. | read |
| `face_blur` | 얼굴 모자이크 처리 | Detect faces in an image and blur (mosaic) them. | read |
| `hide_rrn` | 개인정보 마스킹(주민등록번호) | Mask resident registration numbers found in an image and return the masked image. | read |
| `holiday_info` | 공휴일 조회 | Look up Korean public holidays for a given year and month. | read |
| `search_juso` | 도로명주소 조회 | Search Korean road-name addresses by keyword. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
