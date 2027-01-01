---
name: apick-seomin-loan-products
description: "서민금융 대출상품의 한도·금리·기간·상환방식·대상·제공기관을 조회합니다. Use when the user asks for: 서민금융상품 목록, seomin loan products. (APICK MCP: List loan products for low-income borrowers with limits, interest rates and terms.)"
---

# APICK 서민금융상품 목록

서민금융 대출상품의 한도·금리·기간·상환방식·대상·제공기관을 조회합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-seomin-loan-products https://apick.app/mcp/seomin-loan-products \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `seomin_loan_products`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `seomin_loan_products` — 서민금융상품 목록

## 입력과 호출 예시

### `seomin_loan_products` — 서민금융상품 목록

List loan products for low-income borrowers with limits, interest rates and terms. 서민금융 대출상품의 한도·금리·기간·상환방식·대상·제공기관을 조회합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `basYm` | string | 선택 | 기준 연월 YYYYMM (생략 시 기본값) |
| `financeCtgy` | string | 선택 | 금융 카테고리 코드 (생략 시 기본값) |
| `instCtg` | string | 선택 | 취급 기관 구분 코드 (생략 시 기본값) |
| `ofrInstNm` | string | 선택 | 제공 기관명 (생략 시 기본값) |
| `pageNo` | string | 선택 | 페이지 번호 (1 이상의 정수) (생략 시 기본값) |
| `numOfRows` | string | 선택 | 페이지당 행 수 (1 이상의 정수) (생략 시 기본값) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/seomin_loan_products \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
