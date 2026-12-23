---
name: apick-payment-card-ocr
description: "신용·체크카드 사진에서 카드번호(첫 6자리·끝 4자리만 표시)·유효기간·소유자명을 읽습니다. 카드번호 원문은 응답하거나 저장하지 않습니다. 글자를 읽지 못했거나 카드번호를 찾지 못하면 차감하지 않습니다. Use when the user asks for: 결제카드 판독(OCR), payment card ocr. (APICK MCP: Read a credit or debit card photo and return the masked card number (first 6 and last 4 digits...)"
---

# APICK 결제카드 판독(OCR)

신용·체크카드 사진에서 카드번호(첫 6자리·끝 4자리만 표시)·유효기간·소유자명을 읽습니다. 카드번호 원문은 응답하거나 저장하지 않습니다. 글자를 읽지 못했거나 카드번호를 찾지 못하면 차감하지 않습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-payment-card-ocr https://apick.app/mcp/payment-card-ocr \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `payment_card_ocr`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `payment_card_ocr` — 결제카드 판독(OCR)

## 입력과 호출 예시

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

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
