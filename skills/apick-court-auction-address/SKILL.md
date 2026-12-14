---
name: apick-court-auction-address
description: "주소(도로명·지번)로 전국 법원 경매 물건을 찾습니다. 사건번호를 몰라도 사건·물건·매각기일·감정가·최저가를 확인하며, 정확 일치가 없으면 일부가 겹치는 후보를 점수순으로 돌려줍니다. Use when the user asks for: 법원 경매 주소, court auction address. (APICK MCP: Find Korean court auction items by address..)"
---

# APICK 법원 경매 주소 역조회

주소(도로명·지번)로 전국 법원 경매 물건을 찾습니다. 사건번호를 몰라도 사건·물건·매각기일·감정가·최저가를 확인하며, 정확 일치가 없으면 일부가 겹치는 후보를 점수순으로 돌려줍니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-court-auction-address https://apick.app/mcp/court-auction-address \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `court_auction_address`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `court_auction_address` — 법원 경매 주소 역조회

## 입력과 호출 예시

### `court_auction_address` — 법원 경매 주소 역조회

Find Korean court auction items by address. 주소(도로명·지번)로 전국 법원 경매 물건을 찾습니다. 사건번호를 몰라도 주소만으로 사건·물건·매각기일·감정가·최저가를 확인합니다. 정확 일치가 없으면 일부가 겹치는 후보를 점수순으로 돌려줍니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `address` | string | 필수 | 지번 또는 도로명 주소 (예: 서울특별시 강서구 등촌동 123-4) |
| `status` | string | 선택 | live 입찰 예정(기본), all 목록에서 사라진 물건 포함 |
| `limit` | integer | 선택 | 후보 건수 (기본 20, 최대 50) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/court_auction_address \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"address":"<address>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
