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

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
