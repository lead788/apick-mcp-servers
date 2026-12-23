---
name: apick-file-convert
description: "한글(HWP·HWPX), 워드, 엑셀, PPT, PDF, 이메일(EML·MSG), 전자책, 이미지(HEIC·PSD·SVG 등), 자막, 지도 데이터, 도면, 글꼴, 3D 파일을 to 에 적은 형식으로 바꿉니다. 결과가 여러 개면 ZIP 으로 돌려줍니다. PDF 를 DOCX·이미지로 바꿀 때는 pdf_to_docx·pdf_to_image 를 씁니다. 실패는 과금하지 않습니다. Use when the user asks for: 파일 형식 변환, file convert. (APICK MCP: Convert a file to another format.)"
---

# APICK 파일 형식 변환

한글(HWP·HWPX), 워드, 엑셀, PPT, PDF, 이메일(EML·MSG), 전자책, 이미지(HEIC·PSD·SVG 등), 자막, 지도 데이터, 도면, 글꼴, 3D 파일을 to 에 적은 형식으로 바꿉니다. 결과가 여러 개면 ZIP 으로 돌려줍니다. PDF 를 DOCX·이미지로 바꿀 때는 pdf_to_docx·pdf_to_image 를 씁니다. 실패는 과금하지 않습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-file-convert https://apick.app/mcp/file-convert \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `file_convert`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `file_convert` — 파일 형식 변환

## 입력과 호출 예시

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

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
