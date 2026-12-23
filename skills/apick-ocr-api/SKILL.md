---
name: apick-ocr-api
description: "이미지 파일에서 텍스트를 추출해 전체 텍스트(full_text)를 반환합니다. 문서 사진, 스캔 이미지, 캡처 화면 등 범용 이미지에 사용합니다. doc_type 을 주면 명함·신분증·등기부등본·영수증·세금계산서·통장·자동차등록증 등 문서 종류를 자동으로 골라 항목별로 뽑아 주고, 주민등록번호·계좌번호·카드번호는 기본으로 가립니다. 주민등록등본·가족관... Use when the user asks for: 이미지 텍스트 추출(OCR), ocr. (APICK MCP: Extract text from an image file (OCR))"
---

# APICK 이미지 텍스트 추출(OCR)

이미지 파일에서 텍스트를 추출해 전체 텍스트(full_text)를 반환합니다. 문서 사진, 스캔 이미지, 캡처 화면 등 범용 이미지에 사용합니다. doc_type 을 주면 명함·신분증·등기부등본·영수증·세금계산서·통장·자동차등록증 등 문서 종류를 자동으로 골라 항목별로 뽑아 주고, 주민등록번호·계좌번호·카드번호는 기본으로 가립니다. 주민등록등본·가족관...

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-ocr-api https://apick.app/mcp/ocr-api \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `ocr`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `ocr` — 이미지 텍스트 추출(OCR)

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

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
