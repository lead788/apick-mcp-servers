# APICK 웹 페이지 변경 확인

**Check whether a web page changed compared with a previously seen text snapshot..**

이전 본문과 현재 본문을 비교해 페이지 변경 여부를 예/아니오로 판정합니다. 가격·공지·약관 변경 감지에 씁니다. 변경된 행 목록은 원천 웹 비교 상품에서 확인하세요. 이전·현재 본문을 비교했으면 과금됩니다. 본문이 전혀 없으면 판정하지 않고 과금되지 않습니다.

- Endpoint: `https://apick.app/mcp/web-page-diff-check` (Streamable HTTP)
- Registry: `app.apick/web-page-diff-check`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-web-page-diff-check https://apick.app/mcp/web-page-diff-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-web-page-diff-check": {
      "url": "https://apick.app/mcp/web-page-diff-check",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `web_page_diff_check` | 웹 페이지 변경 확인 | Check whether a web page changed compared with a previously seen text snapshot. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
