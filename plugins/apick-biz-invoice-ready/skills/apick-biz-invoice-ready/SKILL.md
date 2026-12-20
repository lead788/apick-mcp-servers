---
name: apick-biz-invoice-ready
description: "사업자등록번호로 거래처의 과세유형을 확인해 세금계산서 발행 가능 여부를 예/아니오로 판정합니다. 경리·정산에서 거래처 등록 전 발행 가능 여부를 확인할 때 씁니다. 면세사업자여서 발행 불가여도(아니오) 과세유형 확인이 정상으로 끝났으므로 과금됩니다. 사업자를 찾지 못했거나 과세유형을 확인하지 못하면 과금되지 않습니다. Use when the user asks for: 세금계산서 발행 가능 판정, biz invoice ready. (APICK MCP: Check whether a Korean business (by registration number) can receive a tax invoice based on its...)"
---

# APICK 세금계산서 발행 가능 판정

사업자등록번호로 거래처의 과세유형을 확인해 세금계산서 발행 가능 여부를 예/아니오로 판정합니다. 경리·정산에서 거래처 등록 전 발행 가능 여부를 확인할 때 씁니다. 면세사업자여서 발행 불가여도(아니오) 과세유형 확인이 정상으로 끝났으므로 과금됩니다. 사업자를 찾지 못했거나 과세유형을 확인하지 못하면 과금되지 않습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-biz-invoice-ready https://apick.app/mcp/biz-invoice-ready \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `biz_invoice_ready`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `biz_invoice_ready` — 세금계산서 발행 가능 판정

## 입력과 호출 예시

### `biz_invoice_ready` — 세금계산서 발행 가능 판정

Check whether a Korean business (by registration number) can receive a tax invoice based on its tax type (yes/no). 사업자등록번호로 거래처의 과세유형을 확인해 세금계산서 발행 가능 여부를 예/아니오로 판정합니다. 경리·정산에서 거래처 등록 전 발행 가능 여부를 확인할 때 씁니다. 면세사업자여서 발행 불가여도(아니오) 과세유형 확인이 정상으로 끝났으므로 과금됩니다. 사업자를 찾지 못했거나 과세유형을 확인하지 못하면 과금되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `bizno` | string | 필수 | 사업자등록번호 10자리(하이픈 허용) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/biz_invoice_ready \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"bizno":"<bizno>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
