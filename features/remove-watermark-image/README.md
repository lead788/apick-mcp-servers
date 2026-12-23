# APICK 이미지 워터마크 제거

**Remove a visible logo or text watermark from an image the user owns or may edit..**

사용자가 권리를 가진 이미지에서 글자·로고 워터마크를 지웁니다. region(영역 안 글자만), box(영역 전체), logo(투명 PNG 로고 원본과 대조), mask(흰색=제거), document(문서 바탕 글자) 방식을 지원합니다. AI 생성 표시나 콘텐츠 인증 정보(C2PA)가 든 파일은 처리하지 않습니다.

- Endpoint: `https://apick.app/mcp/remove-watermark-image` (Streamable HTTP)
- Registry: `app.apick/remove-watermark-image`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-remove-watermark-image https://apick.app/mcp/remove-watermark-image \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-remove-watermark-image": {
      "url": "https://apick.app/mcp/remove-watermark-image",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `remove_watermark_image` | 이미지 워터마크 제거 | Remove a visible logo or text watermark from an image the user owns or may edit. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
