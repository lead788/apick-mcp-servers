---
name: apick-intranet-toolkit
description: "사내 인트라넷·그룹웨어 개발 필수 도구. 한글·워드 문서 변환, 서식 작성, 전자문서 초안·검토, 회의 음성 기록, 요약·번역, 개인정보 가림을 연결합니다. Use when building or extending: 인트라넷, 그룹웨어, 전자결재, 사내시스템, 문서변환, HWP, 회의록. (APICK MCP: Intranet tools: HWP and Office to PDF, forms, drafting, summary, translation, masking)"
---

# APICK Intranet Toolkit

사내 인트라넷·그룹웨어 개발 필수 도구. 한글·워드 문서 변환, 서식 작성, 전자문서 초안·검토, 회의 음성 기록, 요약·번역, 개인정보 가림을 연결합니다.

## 작업 순서

1. 만들 화면을 아래 '업무 화면별 도구'에서 고릅니다. 표에 없는 기능은 있다고 가정하지 말고 사용자에게 알립니다.
2. 키가 연결돼 있지 않으면 MCP 를 연결합니다. 키는 환경변수로만 씁니다.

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

3. 백엔드에 호출 모듈을 하나만 만들고(타임아웃·오류 처리·키 보관), 화면은 그 모듈을 거치게 합니다.
4. 무료 테스트 경로(`<REST 경로>/test`)로 화면과 오류 처리를 끝낸 뒤 실제 경로로 바꿉니다.

## 업무 화면별 도구

| 업무 화면 | 하는 일 | 도구 |
| --- | --- | --- |
| 자료실·첨부 미리보기 | HWP·DOCX 를 PDF 로, PDF 를 이미지로 | `hwp_to_pdf` `docx_to_pdf` `file_convert` `pdf_to_image` `pdf_merge` `pdf_to_docx` |
| 사내 검색·지식베이스 | 문서를 Markdown 으로 바꿔 색인, 임베딩 | `file_to_markdown` `doc_struct` `text_embedding` |
| 신청서·서식함 | 서식 목록·항목·미리보기와 문서 생성 | `form_list` `form_fields` `form_preview` `form_document` `form_ai_fill` |
| 기안·결재 문서 | 템플릿 기반 초안, 검토, 확정, PDF 내려받기 | `document_templates` `document_template` `document_create` `document_get` `document_list` `document_update` `document_ai_write` `document_review` `document_finalize` `document_download_pdf` |
| 회의록·공지 | 음성 받아쓰기, 요약, 문장 다듬기, 번역 | `stt` `text_summary` `text_polish` `text_translate` `llm_chat` |
| 게시 전 개인정보 가림 | 얼굴 블러, 주민등록번호 가림 | `face_blur` `hide_rrn` |
| 근태·일정 | 공휴일, 주소 검색 | `holiday_info` `search_juso` |

## 지킬 규칙

- 인증키는 서버 환경변수 APICK_API_KEY 로만 읽는다. 브라우저·앱 코드, 저장소, 로그, 대화에 쓰지 않는다. 화면은 자기 백엔드를 부르고 백엔드가 에이픽을 부른다.
- 개발·자동 시험은 무료 테스트 경로(<REST 경로>/test)를 먼저 쓴다. 고정 예시 응답이고 포인트가 차감되지 않는다. 운영 전환은 /test 를 떼는 것뿐이게 만든다.
- 유료 호출 전에 입력 형식을 직접 검사한다. 같은 입력은 업무 화면에서 정한 보관 기간 동안 저장한 결과를 다시 쓴다.
- 응답은 api.success 로 성공을 가린다. 실패하면 error_code 를 기록하고 자동 재시도를 반복하지 않는다.
- 타임아웃을 두고, 상태를 바꾸는 호출(1원 인증, 문서 삭제·확정, 발송류)은 사용자 확인 없이 실행하지 않는다.
- 개인정보는 수집 목적과 동의를 먼저 확인하고 필요한 항목만 저장한다. 로그에는 주민등록번호·계좌번호·신분증 이미지를 남기지 않는다.
- 도구의 입력 이름은 추측하지 말고 tools/list 의 스키마를 따른다.

## 대표 호출

### `text_summary` — 텍스트 요약 AI

Summarize a long text (up to 100,000 characters) into a concise Korean summary. 입력 텍스트(최대 10만 자)의 핵심 내용을 간결하고 정확하게 요약합니다. 모델·파라미터는 서버가 고정하며 빠른 응답에 최적화되어 있습니다. 요청당 기본 100포인트이며, 사용량 금액(모델별 단가 기준)이 더 크면 그 금액이 차감됩니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `text` | string | 필수 | 요약할 원문 텍스트 (최대 100,000자) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/llm/text_summary \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"text":"<text>"}'
```

### `holiday_info` — 공휴일 조회

Look up Korean public holidays for a given year and month. 해당 년월의 대한민국 공휴일 정보를 조회합니다. 영업일 계산, 일정 관리 등에 사용합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `year` | string | 필수 | 조회 년도 (1900 ~ 2200, 예: 2024) |
| `month` | string | 필수 | 조회 월 (1 ~ 12, 예: 02) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/holiday_info \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"year":"<year>","month":"<month>"}'
```

나머지 도구의 입력은 `tools/list` 와 연동 가이드(https://apick.app/dev_guide/mcp)를 참고하세요.
