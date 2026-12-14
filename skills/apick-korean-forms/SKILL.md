---
name: apick-korean-forms
description: "한국 서식(계약서·신청서 등) 목록·항목·미리보기, AI 자동 채우기, 문서 생성. Use when the user asks for: 서식, 계약서서식, 서식자동작성, 문서양식. (APICK MCP: Korean official form catalog, preview, AI auto-fill and PDF generation)"
---

# APICK Korean Forms

한국 서식(계약서·신청서 등) 목록·항목·미리보기, AI 자동 채우기, 문서 생성.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-korean-forms https://apick.app/mcp/korean-forms \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `form_list`, `form_fields`, `form_preview`, `form_document`, `form_bundle`, `form_ai_fill`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `form_list` — 서식 목록
- `form_fields` — 서식 필드 정의
- `form_preview` — 서식 인식 미리보기
- `form_document` — 서식 자동작성
- `form_bundle` — 서식 묶음 ZIP
- `form_ai_fill` — 서식 AI 채우기

## 입력과 호출 예시

### `form_list` — 서식 목록

List the Korean form documents that form_document can generate, with category, purpose, field counts, and availability status (free, no charge). 서식 자동작성에서 만들 수 있는 200종 서식의 키·이름·분류·필드 수와 제공 상태(status: 서비스·준비중, available)를 돌려줍니다. available=false 인 준비중 서식은 form_document 가 FORM_PREPARING 으로 거절하고(무과금), form_bundle 은 ZIP 의 _index.txt 에 실패로 적습니다. 문서를 만들기 전에 form 키를 고를 때 씁니다. category 로 분류를, keyword 로 이름·용도를 좁힐 수 있습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `category` | string | 선택 | 분류 이름 (예: 노무, 부동산, 사업). 생략하면 전체 |
| `keyword` | string | 선택 | 서식 이름·키·용도 검색어 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/form_list \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `form_fields` — 서식 필드 정의

Show the input fields of one Korean form document: key, label, type, required, example (free, no charge). 서식 1종의 입력 항목과 필수 여부·형식·예시 값을 돌려줍니다. form_document 의 data 에 넣을 키를 확인할 때 씁니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `form` | string | 필수 | 서식 키 (예: labor_contract_standard). 전체 목록은 form_list |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/form_fields \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"form":"<form>"}'
```

### `form_preview` — 서식 인식 미리보기

Preview how a Korean form would be filled from free-form text or explicit fields without generating a file (free, no charge). 자유 문장과 정형 필드를 서식에 맞춰 해석한 결과, 비어 있는 필수 항목, 잘못된 형식을 파일 생성 없이 돌려줍니다. 값을 고친 뒤 form_document 로 문서를 만듭니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `form` | string | 필수 | 서식 키 (예: re_lease_housing). 전체 목록은 form_list |
| `text` | string | 선택 | 자유 문장. 라벨 없이도 전화·주소·금액·날짜를 형식으로 인식합니다 |
| `data` | object | 선택 | 정형 필드. 같은 키는 text 보다 우선합니다 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/form_preview \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"form":"<form>"}'
```

### `form_document` — 서식 자동작성

Generate a Korean business form (contract, certificate, application) from free-form text or explicit fields and return it as PDF, DOCX, HWPX, RTF, HTML, Markdown, TXT, JSON, or XLSX. 자유 문장 또는 정형 필드로 계약서·증명서·신고서 등 200종 서식을 만들어 파일로 돌려줍니다. form 에 서식 키(예: labor_contract_standard), text 에 자유 문장, data 에 정형 필드(이름·전화·주소·금액·날짜 등)를 넣습니다. data 가 text 보다 우선하며, 입력하지 않은 항목은 오류가 아니라 빈칸으로 출력됩니다. signature_image·stamp_image 로 서명·도장 그림을 서명란에 넣을 수 있습니다. 서식 키·필드 정의는 /rest/form_list·/rest/form_fields(무료)에서 확인할 수 있습니다. 실제 통용 양식을 확인 중인 준비중 서식(form_list 의 available=false)은 만들지 않고 FORM_PREPARING 오류로 답하며 차감하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `form` | string | 필수 | 서식 키 (예: labor_contract_standard, biz_estimate). 전체 목록은 /rest/form_list(무료) |
| `text` | string | 선택 | 자유 문장. 라벨 없이도 전화·주소·금액·날짜를 형식으로 인식합니다 |
| `data` | object | 선택 | 정형 필드. 서식별 키는 /rest/form_fields(무료)로 확인하며, 같은 키는 text 보다 우선합니다 |
| `format` | string | 선택 | 결과 형식, 기본 pdf. 문서(pdf·docx·hwpx·rtf)는 과금, 값·미리보기 포맷은 낮은 단가 |
| `signature_image` | string | 선택 | 서명 이미지. data:image/png 또는 data:image/jpeg 의 base64 data URL, 300KB 이하. 서명란에 그대로 들어갑니다 |
| `stamp_image` | string | 선택 | 도장·직인 이미지. signature_image 와 같은 형식·크기 제한 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/form_document \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"form":"<form>"}'
```

### `form_bundle` — 서식 묶음 ZIP

Generate up to 10 Korean forms in one call and return a single ZIP with the documents and an index file. 서식 여러 건을 한 번에 만들어 ZIP 하나로 받습니다. forms 배열의 각 항목은 form_document 와 같은 입력(form·text·data·format·signature_image·stamp_image)을 쓰며, 성공한 건만 합계 과금하고 실패 사유는 ZIP 안 _index.txt 에 남깁니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `forms` | array | 필수 | 최대 10건. 각 항목은 {form, text, data, format, signature_image, stamp_image} |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/form_document_batch \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"forms":[]}'
```

### `form_ai_fill` — 서식 AI 채우기

Read a plain-language description of a situation and fill the fields of one Korean form document, returning the values only (no file). 상황을 문장으로 적으면 서식 항목에 맞는 값을 골라 채우고, 경위·사유 같은 서술 항목은 적은 사실만으로 문장을 다듬어 돌려줍니다. 글에 없는 이름·번호·금액·날짜는 만들지 않고 빈칸으로 남깁니다. 결과 values 를 form_document 의 data 로 넘기면 문서가 만들어집니다. 요청당 20P, 처리하지 못하면 차감하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `form` | string | 필수 | 서식 키 (예: hr_written_explanation, labor_contract_standard). 전체 목록은 form_list(무료) |
| `text` | string | 필수 | 상황 설명 문장. 예: (주)에이픽 김철수 대리가 11월 3일 고객 자료를 잘못 보냈다 |
| `data` | object | 선택 | 이미 정한 값. 이 값은 그대로 두고 나머지만 채웁니다 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/form_ai_fill \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"form":"<form>","text":"<text>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
