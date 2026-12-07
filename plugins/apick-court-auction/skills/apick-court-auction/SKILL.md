---
name: apick-court-auction
description: "법원 경매 물건 상세·목록 검색과 신규·변경 물건 피드를 조회합니다. Use when the user asks for: 법원경매, 경매물건, 경매검색, 경매변경. (APICK MCP: Korean court auction listings, search and new or changed item feeds)"
---

# APICK Court Auction

법원 경매 물건 상세·목록 검색과 신규·변경 물건 피드를 조회합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-court-auction https://apick.app/mcp/court-auction \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `court_auction`, `court_auction_search`, `court_auction_changes`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `court_auction` — 법원 경매 사건 조회
- `court_auction_search` — 법원 경매 목록 검색
- `court_auction_changes` — 법원 경매 신규·변경 피드

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
