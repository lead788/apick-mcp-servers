---
name: apick-document-ocr
description: "이미지 문자 인식, 사업자 서류 판독, 결제카드 사진 판독(번호 일부 가림). Use when the user asks for: OCR, 문자인식, 사업자등록증OCR, 카드OCR, 문서정형화. (APICK MCP: General text OCR, business registration document OCR and card photo OCR)"
---

# APICK Document OCR

이미지 문자 인식, 사업자 서류 판독, 결제카드 사진 판독(번호 일부 가림).

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-document-ocr https://apick.app/mcp/document-ocr \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `ocr`, `business_doc_ocr`, `payment_card_ocr`, `doc_struct`, `business_doc_valid`, `doc_struct_ready`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `ocr` — 이미지 텍스트 추출(OCR)
- `business_doc_ocr` — 사업자 서류 판독(OCR)
- `payment_card_ocr` — 결제카드 판독(OCR)
- `doc_struct` — 문서 정형화 추출
- `business_doc_valid` — 사업자 서류 유효 확인
- `doc_struct_ready` — 문서 구조화 준비 확인

## 입력과 호출 예시

### `ocr` — 이미지 텍스트 추출(OCR)

Extract text from an image file (OCR). 이미지 파일에서 텍스트를 추출해 전체 텍스트(full_text)를 반환합니다. 문서 사진, 스캔 이미지, 캡처 화면 등 범용 이미지에 사용합니다. doc_type 을 주면 명함·신분증·등기부등본·영수증·세금계산서·통장·자동차등록증 등 문서 종류를 자동으로 골라 항목별로 뽑아 주고, 주민등록번호·계좌번호·카드번호는 기본으로 가립니다. 주민등록등본·가족관계증명서는 세대주·신청인과 세대원·가족의 주민등록번호를 members 로 함께 뽑습니다. include_sensitive=1 이면 주민등록번호·계좌번호 원문을 필드에 담고 가린 값을 함께 돌려줍니다(카드번호는 항상 가림).

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `doc_type` | string | 선택 | 추출 대상. 기본값 text 는 전문만 돌려줍니다. auto(자동 판별) · business_card(명함) · payment_card(결제카드) · id_card(주민등록증) · driver_license(운전면허증) · passport(여권) · alien_registration(외국인등록증) · residence_registry(주민등록등본) · business_registration(사업자등록증) · ecommerce_registration(통신판매업 신고증) · corporate_registry(법인 등기사항증명서) · real_estate_registry(부동산 등기사항증명서) · seal_certificate(인감증명서) · tax_payment_cert(납세증명서) · tax_invoice(세금계산서) · receipt(영수증) · bankbook(통장사본) · vehicle_registration(자동차등록증) · family_relation(가족관계증명서) · health_insurance(건강보험 자격득실확인서) · employment_certificate(재직증명서) |
| `include_sensitive` | string | 선택 | 1 이면 주민등록번호·계좌번호 원문을 fields 에 담고 가린 값을 masked_fields 에 함께 반환 (카드번호는 항상 가림, 세대원·가족 주민등록번호 포함) |
| `image_url` | file | 필수 | MCP 는 파일의 https URL, REST 는 `image` 필드로 파일 업로드(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/ocr \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "image=@./file"
```

### `business_doc_ocr` — 사업자 서류 판독(OCR)

Read a Korean business registration certificate, e-commerce (mail-order) business registration certificate, corporate registry certificate or seal certificate image and return each field (registration number, business name, representative, address, issue date, officers). Resident registration numbers are masked. Optionally checks the current business status. 사업자등록증·통신판매업 신고증·법인 등기사항증명서·인감증명서 사진에서 등록번호·상호·대표자·주소·발급일·임원을 항목별로 읽고, 등록번호 검증과 현재 사업자 상태 확인(check_status)을 함께 돌려줍니다. include_sensitive=1 이면 인감·납세증명서의 주민등록번호 원문도 돌려줍니다. 주민등록번호는 뒤 6자리를 가립니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `doc_type` | string | 선택 | 문서 종류: auto(기본, 자동 판별) · business_registration(사업자등록증) · ecommerce_registration(통신판매업 신고증) · corporate_registry(법인 등기사항증명서) · seal_certificate(인감증명서) |
| `check_status` | string | 선택 | 1 이면 사업자등록번호로 현재 사업자 상태(계속·휴업·폐업)와 과세유형을 함께 확인 (추가 요금 없음, 등기부·인감증명서는 조회 안 함) |
| `include_text` | string | 선택 | 1 이면 판독한 전체 글자(text)도 함께 반환 |
| `include_sensitive` | string | 선택 | 1 이면 인감·납세증명서 주민등록번호 원문을 fields 에 담고 가린 값을 masked_fields 에 반환 |
| `image_url` | file | 필수 | MCP 는 파일의 https URL, REST 는 `image` 필드로 파일 업로드(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/business_doc_ocr \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "image=@./file"
```

### `payment_card_ocr` — 결제카드 판독(OCR)

Read a credit or debit card photo and return the masked card number (first 6 and last 4 digits only), expiry and cardholder name. The full card number is never returned or stored. 신용·체크카드 사진에서 카드번호(첫 6자리·끝 4자리만 표시)·유효기간·소유자명을 읽습니다. 카드번호 원문은 응답하거나 저장하지 않습니다. 글자를 읽지 못했거나 카드번호를 찾지 못하면 차감하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `image_url` | file | 필수 | MCP 는 파일의 https URL, REST 는 `image` 필드로 파일 업로드(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/payment_card_ocr \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "image=@./file"
```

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

### `business_doc_valid` — 사업자 서류 유효 확인

Check a business document OCR text parses and passes registration-number checks. 사업자등록증 등 사업자 서류 OCR 텍스트를 판독해 등록번호 형식·검증숫자를 검사하고 예/아니오로 답합니다. 거래처 등록·온보딩 검증에 씁니다. 서류를 판독해 검사했으면 과금됩니다. 종류를 찾지 못하거나 핵심 항목이 없으면 과금되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `text` | string | 필수 | 사업자 서류 전체 OCR 텍스트. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/business_doc_valid \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"text":"<text>"}'
```

### `doc_struct_ready` — 문서 구조화 준비 확인

Check whether a document text can be structured into a JSON schema. 문서 텍스트를 구조화 엔진으로 돌려 확정 필드가 생겼는지 예/아니오로 답합니다. 문서 자동화·RAG 전처리 가능 여부 확인에 씁니다. 구조화를 시도해 확정 필드를 만들었으면 과금됩니다. 본문을 읽지 못하면 과금되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `text` | string | 필수 | 구조화할 문서 전체 텍스트. |
| `filename` | string | 선택 | 문서 파일명(확장에 따라 해석 방식이 정해집니다). |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/doc_struct_ready \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"text":"<text>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
