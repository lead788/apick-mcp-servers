---
name: apick-pdf-convert
description: "PDF↔DOCX, PDF→이미지, HTML→PDF, JSON→엑셀, PDF 병합, Base64→이미지 변환. Use when the user asks for: PDF변환, DOCX변환, PDF병합, HTML을PDF로, 엑셀변환. (APICK MCP: Convert PDF, DOCX, HTML, JSON to Excel and images, merge PDFs)"
---

# APICK PDF Convert

PDF↔DOCX, PDF→이미지, HTML→PDF, JSON→엑셀, PDF 병합, Base64→이미지 변환.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-pdf-convert https://apick.app/mcp/pdf-convert \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `pdf_to_docx`, `pdf_to_image`, `pdf_merge`, `html_to_pdf`, `docx_to_pdf`, `json_to_excel` 외 1개.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `pdf_to_docx` — PDF 파일 DOCX 변환
- `pdf_to_image` — PDF 파일 이미지 변환
- `pdf_merge` — PDF 파일 합치기
- `html_to_pdf` — HTML PDF 변환
- `docx_to_pdf` — DOCX 파일을 PDF 파일로 변환
- `json_to_excel` — JSON 데이터 EXCEL 파일 변환
- `base64_to_image` — base64 이미지 변환

## 입력과 호출 예시

### `pdf_to_docx` — PDF 파일 DOCX 변환

Convert a PDF file to a DOCX (Word) file. PDF 파일을 DOCX 파일로 변환해 반환합니다. PDF 형식의 파일만 허용됩니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `pdf_url` | file | 필수 | 파일(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/pdf_to_docx \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "pdf_url=@./file"
```

### `pdf_to_image` — PDF 파일 이미지 변환

Convert each page of a PDF file to PNG images, returned as a ZIP archive. PDF 파일의 각 페이지를 PNG 이미지로 변환하고 ZIP 파일로 묶어 반환합니다. PDF 형식의 파일만 허용됩니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `pdf_url` | file | 필수 | 파일(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/pdf_to_image \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "pdf_url=@./file"
```

### `pdf_merge` — PDF 파일 합치기

Merge two PDF files into one. 두 개의 PDF 파일을 순서대로 하나의 PDF 파일로 합쳐 반환합니다. PDF 형식의 파일만 허용됩니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `pdf_url_1` | file | 필수 | 파일(multipart/form-data) |
| `pdf_url_2` | file | 필수 | 파일(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/pdf_merge \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "pdf_url_1=@./file" \
  -F "pdf_url_2=@./file"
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

Convert a DOCX (Word) file to a PDF file. DOCX 파일을 PDF 파일로 변환해 반환합니다. DOCX 형식의 파일만 허용됩니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `docx_url` | file | 필수 | 파일(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/docx_to_pdf \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "docx_url=@./file"
```

### `json_to_excel` — JSON 데이터 EXCEL 파일 변환

Convert JSON data into an Excel (XLSX) file. JSON 데이터를 EXCEL(XLSX) 파일로 변환해 반환합니다. data_list 는 객체 배열([{"컬럼":"값", ...}, ...]) 또는 2차원 배열([[...], ...]) 형식을 지원합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `data_list` | array | 필수 | 변환할 데이터 목록. 객체 배열 또는 2차원 배열 (2차원 배열은 모든 행의 열 개수가 같아야 함) |
| `sheet_name` | string | 선택 | 엑셀 시트 이름 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/json_to_excel \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"data_list":[]}'
```

### `base64_to_image` — base64 이미지 변환

Decode a base64-encoded image string back into an image file. base64 로 인코딩된 이미지 문자열을 원본 이미지 파일로 디코딩해 반환합니다. "data:image/타입;base64," 접두어가 붙은 문자열도 허용됩니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `base64` | string | 필수 | 이미지 base64 문자열 (data:image/타입;base64, 접두어 허용) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/base64_to_image \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"base64":"<base64>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
