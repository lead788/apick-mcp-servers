---
name: apick-draw-watermark-pdf
description: "Draw a visible text watermark across every page of a PDF file. PDF 파일 전체 페이지에 텍스트 워터마크를 삽입한 PDF 를 반환합니다. 글자 크기·색상·투명도·각도·밀집도·적용 영역을 조절할 수 있으며, PDF 형식의 파일만 허용됩니다. Use when the user asks for: PDF 워터마크 삽입, draw watermark pdf. (APICK MCP: APICK Korean API: draw watermark pdf)"
---

# APICK PDF 워터마크 삽입

Draw a visible text watermark across every page of a PDF file. PDF 파일 전체 페이지에 텍스트 워터마크를 삽입한 PDF 를 반환합니다. 글자 크기·색상·투명도·각도·밀집도·적용 영역을 조절할 수 있으며, PDF 형식의 파일만 허용됩니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-draw-watermark-pdf https://apick.app/mcp/draw-watermark-pdf \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `draw_watermark_pdf`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `draw_watermark_pdf` — PDF 워터마크 삽입

## 입력과 호출 예시

### `draw_watermark_pdf` — PDF 워터마크 삽입

Draw a visible text watermark across every page of a PDF file. PDF 파일 전체 페이지에 텍스트 워터마크를 삽입한 PDF 를 반환합니다. 글자 크기·색상·투명도·각도·밀집도·적용 영역을 조절할 수 있으며, PDF 형식의 파일만 허용됩니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `wm` | string | 필수 | 워터마크 문자열 (최대 30자) |
| `font_size` | integer | 선택 | 워터마크 글자 크기 (8 ~ 30, 기본값 10) |
| `color` | string | 선택 | 워터마크 색상 HEX (000000 ~ FFFFFF, 기본값 EEEEEE) |
| `opacity` | number | 선택 | 워터마크 투명도 (0 ~ 1, 기본값 0.05) |
| `angle` | integer | 선택 | 워터마크 각도 (0 ~ 360, 기본값 35) |
| `density` | integer | 선택 | 워터마크 글자 밀집도 (100 ~ 200, 기본값 150) |
| `width` | integer | 선택 | 워터마크 적용 너비 (0 ~ 2000, 기본값 550, A4 기준) |
| `height` | integer | 선택 | 워터마크 적용 높이 (0 ~ 2000, 기본값 800, A4 기준) |
| `pdf_url` | file | 필수 | MCP 는 파일의 https URL, REST 는 `pdf` 필드로 파일 업로드(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/draw_watermark_pdf \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "pdf=@./file" \
  -F "wm=값"
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
