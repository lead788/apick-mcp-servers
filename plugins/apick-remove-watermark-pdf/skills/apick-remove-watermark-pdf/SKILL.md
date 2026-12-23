---
name: apick-remove-watermark-pdf
description: "사용자가 권리를 가진 PDF에서 배경 글자·도장 워터마크만 지웁니다. 본문 글자 검색과 복사는 그대로 됩니다. Use when the user asks for: PDF 워터마크 제거, remove watermark pdf. (APICK MCP: Remove background text or stamp watermarks from a PDF the user owns or may edit, keeping body...)"
---

# APICK PDF 워터마크 제거

사용자가 권리를 가진 PDF에서 배경 글자·도장 워터마크만 지웁니다. 본문 글자 검색과 복사는 그대로 됩니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-remove-watermark-pdf https://apick.app/mcp/remove-watermark-pdf \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `remove_watermark_pdf`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `remove_watermark_pdf` — PDF 워터마크 제거

## 입력과 호출 예시

### `remove_watermark_pdf` — PDF 워터마크 제거

Remove background text or stamp watermarks from a PDF the user owns or may edit, keeping body text selectable. 사용자가 권리를 가진 PDF에서 배경 글자·도장 워터마크만 지웁니다. 본문 글자 검색과 복사는 그대로 됩니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `rights_confirmed` | string | 필수 | 직접 만들었거나 편집 권한이 있는 파일임을 확인한 값. 사용자가 확인한 경우에만 1 |
| `text` | string | 선택 | 지울 워터마크 글자. 자동으로 찾지 못할 때 지정 |
| `scan` | string | 선택 | 스캔 이미지로 된 PDF면 1. 기본값 0 |
| `pdf_url` | file | 필수 | MCP 는 파일의 https URL, REST 는 `pdf` 필드로 파일 업로드(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/remove_watermark_pdf \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "pdf=@./file" \
  -F "rights_confirmed=1"
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
