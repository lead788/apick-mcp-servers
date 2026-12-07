---
name: apick-youtube-data
description: "유튜브 검색·채널·재생목록·해시태그·댓글·자막·영상 정보·썸네일. Use when the user asks for: 유튜브검색, 유튜브자막, 유튜브댓글, 유튜브채널. (APICK MCP: YouTube search, channels, playlists, comments, subtitles, metadata and thumbnails)"
---

# APICK YouTube Data

유튜브 검색·채널·재생목록·해시태그·댓글·자막·영상 정보·썸네일.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-youtube-data https://apick.app/mcp/youtube-data \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `crawl_youtube`, `youtube_search`, `youtube_playlist`, `youtube_channel`, `youtube_hashtag`, `youtube_comments` 외 4개.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `crawl_youtube` — 유튜브 계정 정보 조회
- `youtube_search` — 유튜브 검색
- `youtube_playlist` — 유튜브 재생목록 조회
- `youtube_channel` — 유튜브 채널 조회
- `youtube_hashtag` — 유튜브 해시태그 영상 조회
- `youtube_comments` — 유튜브 댓글 조회
- `youtube_metadata` — 유튜브 영상 정보 조회
- `youtube_thumbnail` — 유튜브 썸네일 다운로드
- `youtube_subtitle_list` — 유튜브 자막 목록 조회
- `youtube_subtitle` — 유튜브 자막 다운로드

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
