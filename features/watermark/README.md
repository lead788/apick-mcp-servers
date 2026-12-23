# APICK Watermark

**Add, read and remove your own watermarks on PDF, image and video files.**

PDF·이미지에 워터마크를 넣고 읽으며, 내 파일의 이미지·PDF·동영상 워터마크를 지웁니다.

- Endpoint: `https://apick.app/mcp/watermark` (Streamable HTTP)
- Registry: `app.apick/watermark`
- Tools: **7**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-watermark https://apick.app/mcp/watermark \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-watermark": {
      "url": "https://apick.app/mcp/watermark",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 7개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `set_watermark` | 비가시성 워터마크 삽입 | Embed an invisible watermark code into an image. | read |
| `get_watermark` | 비가시성 워터마크 조회 | Read the invisible watermark code embedded in an image. | read |
| `draw_watermark_pdf` | PDF 워터마크 삽입 | Draw a visible text watermark across every page of a PDF file. PDF | read |
| `draw_watermark_image` | Image 워터마크 삽입 | Draw a visible text watermark across an image. | read |
| `remove_watermark_image` | 이미지 워터마크 제거 | Remove a visible logo or text watermark from an image the user owns or may edit. | read |
| `remove_watermark_pdf` | PDF 워터마크 제거 | Remove background text or stamp watermarks from a PDF the user owns or may edit, keeping body text selectable. | read |
| `remove_watermark_video` | 동영상 워터마크 제거 | Remove a fixed logo or text watermark from a video the user owns or may edit. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
