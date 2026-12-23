---
name: apick-video-tools
description: "영상에서 MP3 음성과 대표 썸네일을 추출합니다. Use when the user asks for: 영상MP3추출, 영상썸네일. (APICK MCP: Extract MP3 audio and thumbnails from video files)"
---

# APICK Video Tools

영상에서 MP3 음성과 대표 썸네일을 추출합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-video-tools https://apick.app/mcp/video-tools \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `video_to_mp3`, `extract_video_thumbnail`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `video_to_mp3` — 동영상 MP3 추출
- `extract_video_thumbnail` — 동영상 미리보기 이미지 추출

## 입력과 호출 예시

### `video_to_mp3` — 동영상 MP3 추출

Extract the audio track of a video file as an MP3 file. 동영상 파일에서 오디오를 추출해 MP3 파일로 반환합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `video_url` | file | 필수 | MCP 는 파일의 https URL, REST 는 `video` 필드로 파일 업로드(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/video_to_mp3 \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "video=@./file"
```

### `extract_video_thumbnail` — 동영상 미리보기 이미지 추출

Extract preview thumbnail images from a video at regular intervals and return them as a ZIP file. 동영상에서 일정 구간마다 미리보기 이미지를 추출해 ZIP 파일로 반환합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `width` | string | 선택 | 이미지 가로 길이 (범위: 100 ~ 2000, 기본값 480). 세로 길이는 가로 비율에 따라 자동 계산 |
| `count` | string | 선택 | 추출할 이미지 개수 (범위: 0 ~ 200, 기본값 100) |
| `video_url` | file | 필수 | MCP 는 파일의 https URL, REST 는 `video` 필드로 파일 업로드(multipart/form-data) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/extract_video_thumbnail \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -F "video=@./file"
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
