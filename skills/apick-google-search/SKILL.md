---
name: apick-google-search
description: "구글 웹·이미지·뉴스·쇼핑·지도 검색, 순위 확인, 이미지 역검색. Use when the user asks for: 구글검색, 검색순위, 이미지검색, 구글뉴스, 구글지도. (APICK MCP: Google web, image, news, shopping and maps search, rank checks and reverse image search)"
---

# APICK Google Search

구글 웹·이미지·뉴스·쇼핑·지도 검색, 순위 확인, 이미지 역검색.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-google-search https://apick.app/mcp/google-search \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `google_search`, `google_image_search`, `google_news_search`, `google_shopping_search`, `google_maps_search`, `google_rank_check` 외 1개.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `google_search` — 구글 키워드 검색
- `google_image_search` — 구글 이미지 검색(키워드로 검색)
- `google_news_search` — 구글 뉴스 검색
- `google_shopping_search` — 구글 쇼핑 검색
- `google_maps_search` — 구글 지도 장소 검색
- `google_rank_check` — 구글 검색 순위 확인
- `google_lens_search` — 구글 렌즈 검색(이미지로 검색)

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
