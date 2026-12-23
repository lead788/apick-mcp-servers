---
name: apick-watermark
description: "PDF·이미지에 워터마크를 넣고 읽으며, 내 파일의 이미지·PDF·동영상 워터마크를 지웁니다. Use when the user asks for: 워터마크, PDF워터마크, 이미지워터마크. (APICK MCP: Add, read and remove your own watermarks on PDF, image and video files)"
---

# APICK Watermark

PDF·이미지에 워터마크를 넣고 읽으며, 내 파일의 이미지·PDF·동영상 워터마크를 지웁니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-watermark https://apick.app/mcp/watermark \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `set_watermark`, `get_watermark`, `draw_watermark_pdf`, `draw_watermark_image`, `remove_watermark_image`, `remove_watermark_pdf` 외 1개.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `set_watermark` — 비가시성 워터마크 삽입
- `get_watermark` — 비가시성 워터마크 조회
- `draw_watermark_pdf` — PDF 워터마크 삽입
- `draw_watermark_image` — Image 워터마크 삽입
- `remove_watermark_image` — 이미지 워터마크 제거
- `remove_watermark_pdf` — PDF 워터마크 제거
- `remove_watermark_video` — 동영상 워터마크 제거

## 입력과 호출 예시

### `set_watermark` — 비가시성 워터마크 삽입

Embed an invisible watermark code into an image. 원본 이미지에 보이지 않는 워터마크 코드를 삽입한 PNG 이미지를 반환합니다. 이미지가 일부 변형되어도 높은 확률로 워터마크를 확인할 수 있습니다. PNG, JPEG 등 일반 이미지 포맷을 지원합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `code` | integer | 필수 | 삽입할 워터마크 코드 (1 ~ 21,767,823,359 사이의 숫자) |
| `image_url` | file | 필수 | MCP 는 파일의 https URL, REST 는 `image` 필드로 파일 업로드(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/set_watermark \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "image=@./file" \
  -F "code=값"
```

### `get_watermark` — 비가시성 워터마크 조회

Read the invisible watermark code embedded in an image. 이미지에 삽입된 비가시성 워터마크 코드를 조회해 JSON 으로 반환합니다. 이미지가 일부 변형되어도 높은 확률로 워터마크를 확인할 수 있습니다. PNG, JPEG 등 일반 이미지 포맷을 지원합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `image_url` | file | 필수 | MCP 는 파일의 https URL, REST 는 `image` 필드로 파일 업로드(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_watermark \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "image=@./file"
```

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

### `draw_watermark_image` — Image 워터마크 삽입

Draw a visible text watermark across an image. 이미지 파일에 텍스트 워터마크를 삽입한 PNG 이미지를 반환합니다. 글자 크기·색상·투명도·밀집도를 조절할 수 있으며, PNG, JPEG 등 일반 이미지 포맷을 지원합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `wm` | string | 필수 | 워터마크 문자열 (최대 30자) |
| `font_size` | integer | 선택 | 워터마크 글자 크기 (10 ~ 100, 기본값 10) |
| `color` | string | 선택 | 워터마크 색상 HEX (000000 ~ FFFFFF, 기본값 EEEEEE) |
| `opacity` | number | 선택 | 워터마크 투명도 (0 ~ 1, 기본값 0.5) |
| `density` | integer | 선택 | 워터마크 글자 밀집도 (5 ~ 15, 기본값 10) |
| `image_url` | file | 필수 | MCP 는 파일의 https URL, REST 는 `image` 필드로 파일 업로드(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/draw_watermark_image \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "image=@./file" \
  -F "wm=값"
```

### `remove_watermark_image` — 이미지 워터마크 제거

Remove a visible logo or text watermark from an image the user owns or may edit. 사용자가 권리를 가진 이미지에서 글자·로고 워터마크를 지웁니다. region(영역 안 글자만), box(영역 전체), logo(투명 PNG 로고 원본과 대조), mask(흰색=제거), document(문서 바탕 글자) 방식을 지원합니다. AI 생성 표시나 콘텐츠 인증 정보(C2PA)가 든 파일은 처리하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `rights_confirmed` | string | 필수 | 직접 만들었거나 편집 권한이 있는 파일임을 확인한 값. 사용자가 확인한 경우에만 1 |
| `mode` | string | 선택 | 제거 방식. 기본값 region |
| `regions` | string | 선택 | 워터마크 영역 x,y,너비,높이 (픽셀 또는 %). 여러 곳은 ; 로 구분, 최대 8곳 |
| `sensitivity` | number | 선택 | 글자를 찾는 민감도 0.5~2, 기본값 1 |
| `image_url` | file | 필수 | MCP 는 파일의 https URL, REST 는 `image` 필드로 파일 업로드(multipart/form-data) |
| `logo_url` | file | 선택 | MCP 는 파일의 https URL, REST 는 `logo` 필드로 파일 업로드(multipart/form-data) |
| `mask_url` | file | 선택 | MCP 는 파일의 https URL, REST 는 `mask` 필드로 파일 업로드(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/remove_watermark_image \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "image=@./file" \
  -F "rights_confirmed=1"
```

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

### `remove_watermark_video` — 동영상 워터마크 제거

Remove a fixed logo or text watermark from a video the user owns or may edit. 사용자가 권리를 가진 동영상에서 고정된 로고·글자 워터마크를 지운 MP4를 반환합니다. 2분, 1920×1080 이하를 지원하며 30초당 과금합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `rights_confirmed` | string | 필수 | 직접 만들었거나 편집 권한이 있는 파일임을 확인한 값. 사용자가 확인한 경우에만 1 |
| `regions` | string | 필수 | 워터마크 영역 x,y,너비,높이 (픽셀 또는 %). 여러 곳은 ; 로 구분, 최대 8곳 |
| `mode` | string | 선택 | region은 글자·로고 모양만, box는 영역 전체. 기본값 region |
| `video_url` | file | 필수 | MCP 는 파일의 https URL, REST 는 `video` 필드로 파일 업로드(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/remove_watermark_video \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "video=@./file" \
  -F "rights_confirmed=1" \
  -F "regions=값"
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
