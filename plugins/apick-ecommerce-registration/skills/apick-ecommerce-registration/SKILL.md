---
name: apick-ecommerce-registration
description: "사업자등록번호로 통신판매업 신고 이력 전부(신고번호·상호·대표자·운영상태·신고일자·신고기관·소재지)를 조회합니다. 정상영업 신고가 앞에 오며, 이력이 없으면 count 0 이고 이때도 정상 조회로 과금됩니다. Use when the user asks for: 통신판매업 신고 조회, ecommerce registration. (APICK MCP: Look up every e-commerce (mail-order) business registration filed by a Korean business:...)"
---

# APICK 통신판매업 신고 조회

사업자등록번호로 통신판매업 신고 이력 전부(신고번호·상호·대표자·운영상태·신고일자·신고기관·소재지)를 조회합니다. 정상영업 신고가 앞에 오며, 이력이 없으면 count 0 이고 이때도 정상 조회로 과금됩니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-ecommerce-registration https://apick.app/mcp/ecommerce-registration \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `ecommerce_registration`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `ecommerce_registration` — 통신판매업 신고 조회

## 입력과 호출 예시

### `ecommerce_registration` — 통신판매업 신고 조회

Look up every e-commerce (mail-order) business registration filed by a Korean business: registration number, trade name, representative, operating status, filing date, filing office and address. Active registrations come first. 사업자등록번호로 통신판매업 신고 이력 전부(신고번호·상호·대표자·운영상태·신고일자·신고기관·소재지)를 조회합니다. 정상영업 신고가 앞에 오며, 이력이 없으면 count 0 이고 이때도 정상 조회로 과금됩니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `biz_no` | string | 필수 | 사업자등록번호 10자리 (하이픈 포함 가능, 예: 1234567890) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/ecommerce_registration \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"biz_no":"<biz_no>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
