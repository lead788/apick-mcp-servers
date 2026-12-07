# APICK Image Analysis

**Unsafe image detection, image similarity and word cloud generation.**

유해 이미지 판별, 이미지 유사도, 워드클라우드 생성.

- Endpoint: `https://apick.app/mcp/image-analysis` (Streamable HTTP)
- Registry: `app.apick/image-analysis`
- Tools: **3**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-image-analysis https://apick.app/mcp/image-analysis \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-image-analysis": {
      "url": "https://apick.app/mcp/image-analysis",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 3개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `nsfw_detection` | 선정적인 컨텐츠(NSFW) 탐지 | Detect whether an image contains NSFW (violent or sexually explicit) content and return an nsfw_score. | read |
| `image_similarity` | 이미지 유사도 비교 | Compare a base image with another image and return a similarity score. | read |
| `word_cloud` | 워드클라우드 생성 | Generate a word cloud image (JPEG) from input text, sizing each word by frequency. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
