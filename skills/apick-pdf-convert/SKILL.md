---
name: apick-pdf-convert
description: "HWP→PDF, 문서·이미지 형식 변환, 파일→Markdown, PDF↔DOCX, PDF→이미지, HTML→PDF, JSON→엑셀, PDF 병합, Base64→이미지 변환. Use when the user asks for: PDF변환, HWP변환, 파일변환, DOCX변환, PDF병합, HTML을PDF로, 엑셀변환. (APICK MCP: Convert PDF, DOCX, HTML, JSON to Excel and images, merge PDFs)"
---

# APICK PDF Convert

HWP→PDF, 문서·이미지 형식 변환, 파일→Markdown, PDF↔DOCX, PDF→이미지, HTML→PDF, JSON→엑셀, PDF 병합, Base64→이미지 변환.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-pdf-convert https://apick.app/mcp/pdf-convert \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `pdf_to_docx`, `pdf_to_image`, `pdf_merge`, `html_to_pdf`, `docx_to_pdf`, `hwp_to_pdf` 외 4개.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `pdf_to_docx` — PDF 파일 DOCX 변환
- `pdf_to_image` — PDF 파일 이미지 변환
- `pdf_merge` — PDF 파일 합치기
- `html_to_pdf` — HTML PDF 변환
- `docx_to_pdf` — DOCX 파일을 PDF 파일로 변환
- `hwp_to_pdf` — 한글(HWP) 파일을 PDF로 변환
- `file_convert` — 파일 형식 변환
- `file_to_markdown` — 파일을 Markdown으로 변환
- `json_to_excel` — JSON 데이터 EXCEL 파일 변환
- `base64_to_image` — base64 이미지 변환

## 입력과 호출 예시

### `pdf_to_docx` — PDF 파일 DOCX 변환

Convert a PDF file to a DOCX (Word) file. PDF 파일을 DOCX 파일로 변환해 반환합니다. PDF 형식의 파일만 허용됩니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `pdf_url` | file | 필수 | MCP 는 파일의 https URL, REST 는 `pdf` 필드로 파일 업로드(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/pdf_to_docx \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "pdf=@./file"
```

### `pdf_to_image` — PDF 파일 이미지 변환

Convert each page of a PDF file to PNG images, returned as a ZIP archive. PDF 파일의 각 페이지를 PNG 이미지로 변환하고 ZIP 파일로 묶어 반환합니다. PDF 형식의 파일만 허용됩니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `pdf_url` | file | 필수 | MCP 는 파일의 https URL, REST 는 `pdf` 필드로 파일 업로드(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/pdf_to_image \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "pdf=@./file"
```

### `pdf_merge` — PDF 파일 합치기

Merge two PDF files into one. 두 개의 PDF 파일을 순서대로 하나의 PDF 파일로 합쳐 반환합니다. PDF 형식의 파일만 허용됩니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `pdf_url_1` | file | 필수 | MCP 는 파일의 https URL, REST 는 `pdf1` 필드로 파일 업로드(multipart/form-data) |
| `pdf_url_2` | file | 필수 | MCP 는 파일의 https URL, REST 는 `pdf2` 필드로 파일 업로드(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/pdf_merge \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "pdf1=@./file" \
  -F "pdf2=@./file"
```

### `html_to_pdf` — HTML PDF 변환

Render HTML code into a PDF file. HTML 코드를 렌더링해 PDF 파일로 변환합니다. HTML 문자열을 입력하면 변환된 PDF 파일을 반환합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `html` | string | 필수 | 변환할 HTML 코드 |
| `pagination` | integer | 선택 | 페이지 번호 표시 여부 (0: 없음(기본값), 1: 표시) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/html_to_pdf \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"html":"<html>"}'
```

### `docx_to_pdf` — DOCX 파일을 PDF 파일로 변환

Convert a DOCX (Word) file to a PDF file. DOCX 파일을 PDF 파일로 변환해 반환합니다. DOC, XLSX, PPTX, HWP, HWPX 파일도 주소의 확장자가 맞으면 받습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `docx_url` | file | 필수 | MCP 는 파일의 https URL, REST 는 `docx` 필드로 파일 업로드(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/docx_to_pdf \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "docx=@./file"
```

### `hwp_to_pdf` — 한글(HWP) 파일을 PDF로 변환

Convert a Hangul document (HWP, HWPX) to PDF. 한글 문서를 PDF 파일로 변환해 반환합니다. 실패는 과금하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `filename` | string | 선택 | 원본 파일 이름. 파일 주소에 확장자가 없을 때 넣습니다. 예: 공문.hwp |
| `file_url` | file | 필수 | MCP 는 파일의 https URL, REST 는 `file` 필드로 파일 업로드(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/hwp_to_pdf \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "file=@./공문.hwp"
```

### `file_convert` — 파일 형식 변환

Convert a file to another format. 한글(HWP·HWPX), 워드, 엑셀, PPT, PDF, 이메일(EML·MSG), 전자책, 이미지(HEIC·PSD·SVG 등), 자막, 지도 데이터, 도면, 글꼴, 3D 파일을 to 에 적은 형식으로 바꿉니다. 결과가 여러 개면 ZIP 으로 돌려줍니다. PDF 를 DOCX·이미지로 바꿀 때는 pdf_to_docx·pdf_to_image 를 씁니다. 실패는 과금하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `to` | string | 필수 | 바꿀 형식의 확장자. 예: pdf, docx, hwpx, xlsx, csv, md, jpg, png |
| `filename` | string | 선택 | 원본 파일 이름. 파일 주소에 확장자가 없을 때 넣습니다. 예: 계약서.hwp |
| `file_url` | file | 필수 | MCP 는 파일의 https URL, REST 는 `file` 필드로 파일 업로드(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/file_convert \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "file=@./계약서.hwp" \
  -F "to=pdf"
```

### `file_to_markdown` — 파일을 Markdown으로 변환

Convert a document file to Markdown text. 한글·워드·엑셀·PPT·PDF·이메일·전자책 파일의 글과 표를 Markdown 으로 돌려줍니다. 스캔 문서는 OCR 상품을 씁니다. 실패는 과금하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `filename` | string | 선택 | 원본 파일 이름. 파일 주소에 확장자가 없을 때 넣습니다. 예: 보고서.hwpx |
| `file_url` | file | 필수 | MCP 는 파일의 https URL, REST 는 `file` 필드로 파일 업로드(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/file_to_markdown \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "file=@./보고서.hwpx"
```

나머지 도구의 입력은 `tools/list` 와 연동 가이드를 참고하세요.

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
