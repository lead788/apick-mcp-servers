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

## 입력과 호출 예시

### `crawl_youtube` — 유튜브 계정 정보 조회

Look up a YouTube channel profile and its latest uploaded videos. 유튜브 계정(채널) 정보와 최근 게시한 동영상 정보를 조회해 반환합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `user_id` | string | 필수 | 조회할 유튜브 채널 아이디(예: CNN)·핸들(@CNN)·채널 ID(UC…) 또는 채널 URL |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/crawl_youtube \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"user_id":"<user_id>"}'
```

### `youtube_search` — 유튜브 검색

Search YouTube by keyword and list videos, shorts, channels or playlists with title, channel, duration, views and thumbnail. Supports sort (relevance, date, views, rating) and filters (upload date, type, duration). 키워드로 유튜브 영상·쇼츠·채널·재생목록을 검색합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `query` | string | 필수 | 검색어 (1~200자) |
| `count` | integer | 선택 | 결과 수 1~50 (기본 10) |
| `sort` | string | 선택 | 정렬: relevance(관련도, 기본)·date(업로드일)·views(조회수)·rating(평점) |
| `type` | string | 선택 | 결과 종류 (기본 any) |
| `upload_date` | string | 선택 | 업로드 시기 (기본 any) |
| `duration` | string | 선택 | 길이: short(4분 미만)·medium(4~20분)·long(20분 초과) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/youtube_search \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"query":"<query>"}'
```

### `youtube_playlist` — 유튜브 재생목록 조회

Look up a public YouTube playlist: title, channel, video count and the list of videos in it. 유튜브 공개 재생목록의 제목·채널·영상 수와 수록 영상 목록을 조회합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `url` | string | 필수 | 재생목록 URL(list= 포함) 또는 재생목록 ID (예: PL...) |
| `count` | integer | 선택 | 받을 영상 수 1~200 (기본 50) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/youtube_playlist \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"url":"<url>"}'
```

### `youtube_channel` — 유튜브 채널 조회

Look up a YouTube channel (name, handle, subscribers, description) and list items of its videos, shorts, live or playlists tab. 유튜브 채널의 이름·핸들·구독자 수·소개와 영상·쇼츠·라이브·재생목록 탭의 목록을 조회합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `channel` | string | 필수 | 채널 URL, 핸들(@이름) 또는 채널 ID(UC...) |
| `tab` | string | 선택 | 목록 탭 (기본 videos) |
| `count` | integer | 선택 | 받을 항목 수 1~100 (기본 30) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/youtube_channel \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"channel":"<channel>"}'
```

### `youtube_hashtag` — 유튜브 해시태그 영상 조회

List videos on a YouTube hashtag page. 유튜브 해시태그 페이지에 올라온 영상 목록을 조회합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `hashtag` | string | 필수 | 해시태그 (# 생략 가능, 예: kpop) |
| `count` | integer | 선택 | 받을 영상 수 1~100 (기본 30) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/youtube_hashtag \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"hashtag":"<hashtag>"}'
```

### `youtube_comments` — 유튜브 댓글 조회

List comments of a public YouTube video sorted by top or newest, with author, text, likes, pinned/hearted flags and optional replies. 유튜브 공개 영상의 댓글을 인기순 또는 최신순으로 조회합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `url` | string | 필수 | 유튜브 영상 URL 또는 11자리 영상 ID |
| `count` | integer | 선택 | 받을 댓글 수 1~200 (기본 20, 답글 포함) |
| `sort` | string | 선택 | top(인기순, 기본)·new(최신순) |
| `replies` | boolean | 선택 | true면 댓글마다 답글을 최대 5개까지 함께 받습니다 (기본 false) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/youtube_comments \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"url":"<url>"}'
```

### `youtube_metadata` — 유튜브 영상 정보 조회

Look up metadata of a public YouTube video: title, channel, duration, views, likes, upload date, description, tags, chapters and thumbnails. 유튜브 공개 영상의 제목·채널·길이·조회수·좋아요·업로드일·설명·태그·챕터·썸네일 목록을 조회합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `url` | string | 필수 | 유튜브 영상 URL 또는 11자리 영상 ID (예: https://www.youtube.com/watch?v=..., https://youtu.be/..., /shorts/...) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/youtube_metadata \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"url":"<url>"}'
```

### `youtube_thumbnail` — 유튜브 썸네일 다운로드

Download the largest thumbnail of a public YouTube video as a JPG image. 유튜브 공개 영상의 가장 큰 썸네일 이미지를 JPG 파일로 내려받습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `url` | string | 필수 | 유튜브 영상 URL 또는 11자리 영상 ID |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/youtube_thumbnail \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"url":"<url>"}'
```

나머지 도구의 입력은 `tools/list` 와 연동 가이드를 참고하세요.

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
