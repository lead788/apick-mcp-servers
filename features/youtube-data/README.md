# APICK YouTube Data

**YouTube search, channels, playlists, comments, subtitles, metadata and thumbnails.**

유튜브 검색·채널·재생목록·해시태그·댓글·자막·영상 정보·썸네일.

- Endpoint: `https://apick.app/mcp/youtube-data` (Streamable HTTP)
- Registry: `app.apick/youtube-data`
- Tools: **10**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-youtube-data https://apick.app/mcp/youtube-data \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-youtube-data": {
      "url": "https://apick.app/mcp/youtube-data",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 10개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `crawl_youtube` | 유튜브 계정 정보 조회 | Look up a YouTube channel profile and its latest uploaded videos. | read |
| `youtube_search` | 유튜브 검색 | Search YouTube by keyword and list videos, shorts, channels or playlists with title, channel, duration, views and thumbnail. Supports sort (relevance, date, views, rating) and filters (upload date, type, duration). | read |
| `youtube_playlist` | 유튜브 재생목록 조회 | Look up a public YouTube playlist: title, channel, video count and the list of videos in it. | read |
| `youtube_channel` | 유튜브 채널 조회 | Look up a YouTube channel (name, handle, subscribers, description) and list items of its videos, shorts, live or playlists tab. | read |
| `youtube_hashtag` | 유튜브 해시태그 영상 조회 | List videos on a YouTube hashtag page. | read |
| `youtube_comments` | 유튜브 댓글 조회 | List comments of a public YouTube video sorted by top or newest, with author, text, likes, pinned/hearted flags and optional replies. | read |
| `youtube_metadata` | 유튜브 영상 정보 조회 | Look up metadata of a public YouTube video: title, channel, duration, views, likes, upload date, description, tags, chapters and thumbnails. | read |
| `youtube_thumbnail` | 유튜브 썸네일 다운로드 | Download the largest thumbnail of a public YouTube video as a JPG image. | read |
| `youtube_subtitle_list` | 유튜브 자막 목록 조회 | List the manual and auto-generated subtitle languages available for a public YouTube video. | read |
| `youtube_subtitle` | 유튜브 자막 다운로드 | Download the subtitles of a public YouTube video in one language as VTT, SRT or plain text. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
