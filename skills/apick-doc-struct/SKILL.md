---
name: apick-doc-struct
description: "문서 파일(file_base64 + filename) 또는 원문 텍스트(text)를 보내면 정형화된 JSON·XML·Markdown 과 스키마 설명 JSON 을 돌려줍니다. 지원 형식: pdf·docx·doc·hwp·hwpx·xlsx·xls·pptx·ppt·odt·ods·odp·rtf·txt·md·csv·html·json·xml·eml·msg·epub·fb2·mht·yaml·toml·jsonl·jpg·png·webp·gif·tiff. output_format 으로 json(기본)·xml·markdown·all 을 고르고, schema_hint 로 원하는 항목 모양을 알려줄 수 있습니다. 스캔 PDF 와 사진(jpg·png·webp·gif·tiff)은 그림 속 글자를 읽어 정형화합니다(그림으로 된 쪽은... Use when the user asks for: 문서 정형화 추출, doc struct. (APICK MCP: Turn an unstructured document into structured data.)"
---

# APICK 문서 정형화 추출

문서 파일(file_base64 + filename) 또는 원문 텍스트(text)를 보내면 정형화된 JSON·XML·Markdown 과 스키마 설명 JSON 을 돌려줍니다. 지원 형식: pdf·docx·doc·hwp·hwpx·xlsx·xls·pptx·ppt·odt·ods·odp·rtf·txt·md·csv·html·json·xml·eml·msg·epub·fb2·mht·yaml·toml·jsonl·jpg·png·webp·gif·tiff. output_format 으로 json(기본)·xml·markdown·all 을 고르고, schema_hint 로 원하는 항목 모양을 알려줄 수 있습니다. 스캔 PDF 와 사진(jpg·png·webp·gif·tiff)은 그림 속 글자를 읽어 정형화합니다(그림으로 된 쪽은...

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-doc-struct https://apick.app/mcp/doc-struct \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `doc_struct`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `doc_struct` — 문서 정형화 추출

## 입력과 호출 예시

### `doc_struct` — 문서 정형화 추출

Turn an unstructured document into structured data. 문서 파일(file_base64 + filename) 또는 원문 텍스트(text)를 보내면 정형화된 JSON·XML·Markdown 과 스키마 설명 JSON 을 돌려줍니다. 지원 형식: pdf·docx·doc·hwp·hwpx·xlsx·xls·pptx·ppt·odt·ods·odp·rtf·txt·md·csv·html·json·xml·eml·msg·epub·fb2·mht·yaml·toml·jsonl·jpg·png·webp·gif·tiff. output_format 으로 json(기본)·xml·markdown·all 을 고르고, schema_hint 로 원하는 항목 모양을 알려줄 수 있습니다. 스캔 PDF 와 사진(jpg·png·webp·gif·tiff)은 그림 속 글자를 읽어 정형화합니다(그림으로 된 쪽은 20쪽까지). 입력 오류·미지원 형식·정형화 실패는 과금하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `file_base64` | string | 선택 | 문서 파일을 base64 로 인코딩한 값 (pdf·docx·doc·hwp·hwpx·xlsx·xls·pptx·ppt·odt·ods·odp·rtf·txt·md·csv·html·json·xml·eml·msg·epub·fb2·mht·yaml·toml·jsonl·jpg·png·webp·gif·tiff, 20MB 이하). text 와 둘 중 하나 |
| `filename` | string | 선택 | 파일 이름(확장자로 형식을 판별). file_base64 와 함께 보냅니다 |
| `text` | string | 선택 | 원문 텍스트(200,000자 이하). file_base64 와 둘 중 하나 |
| `output_format` | string | 선택 | 출력 형식 (기본 json, all 이면 셋 다) |
| `doc_type` | string | 선택 | 문서 종류 (기본 auto) |
| `engine` | string | 선택 | 정형화 방식 (기본 auto) |
| `schema_hint` | string | 선택 | 원하는 결과 모양 설명(문자열 또는 JSON 객체 문자열) |
| `include_schema` | boolean | 선택 | 스키마 설명 JSON 을 함께 받을지 (기본 true) |
| `include_text` | boolean | 선택 | 추출에 쓴 원문 텍스트를 함께 받을지 (기본 false) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/doc_struct \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
