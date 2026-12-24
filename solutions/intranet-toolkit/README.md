# APICK Intranet Toolkit

사내 인트라넷·그룹웨어 개발 필수 도구. 한글·워드 문서 변환, 서식 작성, 전자문서 초안·검토, 회의 음성 기록, 요약·번역, 개인정보 가림을 연결합니다.

**도구 33개** · MCP `https://apick.app/mcp/intranet-toolkit` · Registry `app.apick/intranet-toolkit`

## 이런 화면을 만들 때 씁니다

| 업무 화면 | 하는 일 | 도구 |
| --- | --- | --- |
| 자료실·첨부 미리보기 | HWP·DOCX 를 PDF 로, PDF 를 이미지로 | `hwp_to_pdf` `docx_to_pdf` `file_convert` `pdf_to_image` `pdf_merge` `pdf_to_docx` |
| 사내 검색·지식베이스 | 문서를 Markdown 으로 바꿔 색인, 임베딩 | `file_to_markdown` `doc_struct` `text_embedding` |
| 신청서·서식함 | 서식 목록·항목·미리보기와 문서 생성 | `form_list` `form_fields` `form_preview` `form_document` `form_ai_fill` |
| 기안·결재 문서 | 템플릿 기반 초안, 검토, 확정, PDF 내려받기 | `document_templates` `document_template` `document_create` `document_get` `document_list` `document_update` `document_ai_write` `document_review` `document_finalize` `document_download_pdf` |
| 회의록·공지 | 음성 받아쓰기, 요약, 문장 다듬기, 번역 | `stt` `text_summary` `text_polish` `text_translate` `llm_chat` |
| 게시 전 개인정보 가림 | 얼굴 블러, 주민등록번호 가림 | `face_blur` `hide_rrn` |
| 근태·일정 | 공휴일, 주소 검색 | `holiday_info` `search_juso` |

## 1. 코딩 에이전트에 MCP 연결

```bash
claude mcp add --transport http apick-intranet-toolkit https://apick.app/mcp/intranet-toolkit \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-intranet-toolkit": {
      "url": "https://apick.app/mcp/intranet-toolkit",
      "headers": {"Authorization":"Bearer ${APICK_API_KEY}"}
    }
  }
}
```

인증키는 [apick.app](https://apick.app) 가입 후 발급합니다(가입 시 1,000포인트 무료). `tools/list` 는 키 없이 동작합니다.

## 2. 지시문 붙이기

[AGENTS.md](AGENTS.md) 내용을 프로젝트의 `AGENTS.md` 또는 `CLAUDE.md` 에 붙여 넣으면, 에이전트가 업무 화면에 맞는 도구를 고르고 키·과금·개인정보 규칙을 지키며 코드를 씁니다.

## 3. 스킬로 설치

```bash
npx skills add lead788/apick-mcp-servers --skill apick-intranet-toolkit
```
```
/plugin marketplace add lead788/apick-mcp-servers
/plugin install apick-intranet-toolkit@apick
```

## 4. 연동 코드

- [examples/apick.mjs](examples/apick.mjs) — Node.js 18+
- [examples/apick.py](examples/apick.py) — Python 3.9+

두 예제 모두 **무료 테스트 경로**로 먼저 실행됩니다(고정 예시 응답, 포인트 차감 없음). 실제 조회는 `APICK_LIVE=1` 로 켭니다.

```bash
APICK_API_KEY=... node examples/apick.mjs
```

연동 가이드: https://apick.app/dev_guide/mcp · [다른 업무 묶음](../README.md)
