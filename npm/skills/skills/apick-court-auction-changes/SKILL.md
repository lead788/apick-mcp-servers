---
name: apick-court-auction-changes
description: "지정한 시각(since) 이후 새로 올라오거나 매각기일·최저매각가격·매각결과가 바뀐 법원 경매 물건을 변경 기록 순서로 받습니다. 다음 호출은 응답의 next_cursor 를 보내면 중복·누락이 없습니다. 한 번에 최대 500건(limit)이며 변경이 없으면 빈 목록으로 응답하고 정상 조회로 과금됩니다. 매각·유찰 결과는 매각기일 다음날부터 최대 7일 동안만 제공됩니다. 정보 제공: 대한민국법원 법원경매정보. Use when the user asks for: 법원 경매 신규·변경 피드, court auction changes. (APICK MCP: Get Korean court auction items that are new or changed since a given time, in change order.)"
---

# APICK 법원 경매 신규·변경 피드

지정한 시각(since) 이후 새로 올라오거나 매각기일·최저매각가격·매각결과가 바뀐 법원 경매 물건을 변경 기록 순서로 받습니다. 다음 호출은 응답의 next_cursor 를 보내면 중복·누락이 없습니다. 한 번에 최대 500건(limit)이며 변경이 없으면 빈 목록으로 응답하고 정상 조회로 과금됩니다. 매각·유찰 결과는 매각기일 다음날부터 최대 7일 동안만 제공됩니다. 정보 제공: 대한민국법원 법원경매정보.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-court-auction-changes https://apick.app/mcp/court-auction-changes \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `court_auction_changes`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `court_auction_changes` — 법원 경매 신규·변경 피드

## 입력과 호출 예시

### `court_auction_changes` — 법원 경매 신규·변경 피드

Get Korean court auction items that are new or changed since a given time, in change order. 지정한 시각(since) 이후 새로 올라오거나 매각기일·최저매각가격·매각결과가 바뀐 법원 경매 물건을 변경 기록 순서로 받습니다. 다음 호출은 응답의 next_cursor 를 보내면 중복·누락이 없습니다. 한 번에 최대 500건(limit)이며 변경이 없으면 빈 목록으로 응답하고 정상 조회로 과금됩니다. 매각·유찰 결과는 매각기일 다음날부터 최대 7일 동안만 제공됩니다. 정보 제공: 대한민국법원 법원경매정보.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `since` | string | 선택 | 이 시각 이후의 변경 (ISO 시각 예: 2026-12-01T00:00:00+09:00, 시간대를 생략하면 한국 시간). next_cursor 가 있으면 무시, 둘 다 없으면 최근 24시간 |
| `next_cursor` | string | 선택 | 이전 응답의 next_cursor. 이어서 받을 때 그대로 보냅니다 |
| `limit` | integer | 선택 | 한 번에 받을 건수 (기본 100, 최대 500) |
| `court` | string | 선택 | 법원 이름(앞부분 가능) 또는 법원 코드. 생략하면 전국 |
| `kind` | string | 선택 | 용도: 토지·건물·차량, 또는 용도 이름에 포함된 글자(아파트·오피스텔 등) |
| `change_type` | string | 선택 | 변경 종류. 생략하면 전체 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/court_auction_changes \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
