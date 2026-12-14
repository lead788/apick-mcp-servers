# APICK 구글 지도 장소 검색

**Google Maps place search: return up to 20 places (name, address, phone, rating, reviews, hours,....**

키워드의 구글 지도 장소(상호·주소·전화·평점·리뷰 수·영업시간·좌표)를 최대 20곳 조회합니다. 지도 페이지 렌더링 때문에 보통 15~25초, 최대 25초 안에 응답합니다.

- Endpoint: `https://apick.app/mcp/google-maps-search` (Streamable HTTP)
- Registry: `app.apick/google-maps-search`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-google-maps-search https://apick.app/mcp/google-maps-search \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-google-maps-search": {
      "url": "https://apick.app/mcp/google-maps-search",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `google_maps_search` | 구글 지도 장소 검색 | Google Maps place search: return up to 20 places (name, address, phone, rating, reviews, hours, coordinates) for a keyword. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
