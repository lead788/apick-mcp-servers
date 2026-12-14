---
name: apick-tax-invoice-third-party-check
description: "제3자 발급사실 조회). 공급자 사업자등록번호·공급받는자 등록번호·승인번호·작성일자·공급가액으로 전자세금계산서·전자계산서 발급 사실을 확인합니다. 확인 결과는 verified(true 발급 사실 확인, false 발급 이력 없음)로 응답하며 원문은 돌려주지 않습니다. Use when the user asks for: 전자세금계산서 발급사실 확인, tax invoice third party check. (APICK MCP: Verify the issuance of a Korean electronic tax invoice or e-statement ()"
---

# APICK 전자세금계산서 발급사실 확인

제3자 발급사실 조회). 공급자 사업자등록번호·공급받는자 등록번호·승인번호·작성일자·공급가액으로 전자세금계산서·전자계산서 발급 사실을 확인합니다. 확인 결과는 verified(true 발급 사실 확인, false 발급 이력 없음)로 응답하며 원문은 돌려주지 않습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-tax-invoice-third-party-check https://apick.app/mcp/tax-invoice-third-party-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `tax_invoice_third_party_check`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `tax_invoice_third_party_check` — 전자세금계산서 발급사실 확인

## 입력과 호출 예시

### `tax_invoice_third_party_check` — 전자세금계산서 발급사실 확인

Verify the issuance of a Korean electronic tax invoice or e-statement (제3자 발급사실 조회). 공급자 사업자등록번호·공급받는자 등록번호·승인번호·작성일자·공급가액으로 전자세금계산서·전자계산서 발급 사실을 확인합니다. 확인 결과는 verified(true 발급 사실 확인, false 발급 이력 없음)로 응답하며 원문은 돌려주지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `splr_no` | string | 필수 | 공급자 사업자등록번호 10자리 |
| `dmnr_no` | string | 필수 | 공급받는자 등록번호 — 사업자 10자리 또는 주민 13자리 |
| `etan` | string | 필수 | 승인번호(24자리 이상, 공백·하이픈 제거 후 사용) |
| `wrt_dt` | string | 필수 | 작성일자 YYYYMMDD |
| `sum_amt` | string | 필수 | 공급가액(원, 숫자만) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/tax_invoice_third_party_check \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"splr_no":"<splr_no>","dmnr_no":"<dmnr_no>","etan":"<etan>","wrt_dt":"<wrt_dt>","sum_amt":"<sum_amt>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
