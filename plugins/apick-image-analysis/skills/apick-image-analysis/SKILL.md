---
name: apick-image-analysis
description: "유해 이미지 판별, 이미지 유사도, 워드클라우드 생성. Use when the user asks for: 유해이미지, 이미지유사도, 워드클라우드. (APICK MCP: Unsafe image detection, image similarity and word cloud generation)"
---

# APICK Image Analysis

유해 이미지 판별, 이미지 유사도, 워드클라우드 생성.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-image-analysis https://apick.app/mcp/image-analysis \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `nsfw_detection`, `image_similarity`, `word_cloud`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `nsfw_detection` — 선정적인 컨텐츠(NSFW) 탐지
- `image_similarity` — 이미지 유사도 비교
- `word_cloud` — 워드클라우드 생성

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
