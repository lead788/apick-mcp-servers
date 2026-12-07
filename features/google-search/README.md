# APICK Google Search

**Google web, image, news, shopping and maps search, rank checks and reverse image search.**

구글 웹·이미지·뉴스·쇼핑·지도 검색, 순위 확인, 이미지 역검색.

- Endpoint: `https://apick.app/mcp/google-search` (Streamable HTTP)
- Registry: `app.apick/google-search`
- Tools: **7**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-google-search https://apick.app/mcp/google-search \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-google-search": {
      "url": "https://apick.app/mcp/google-search",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 7개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `google_search` | 구글 키워드 검색 | Google keyword search: return web search results (link, title, snippet) for a keyword. | read |
| `google_image_search` | 구글 이미지 검색(키워드로 검색) | Google image search by keyword: return image results (image URL, source link, title). | read |
| `google_news_search` | 구글 뉴스 검색 | Google News search: return news results (title, publisher, published time, link) for a keyword. | read |
| `google_shopping_search` | 구글 쇼핑 검색 | Google Shopping search: return product results (title, price, shop, rating, link) for a keyword. | read |
| `google_maps_search` | 구글 지도 장소 검색 | Google Maps place search: return up to 20 places (name, address, phone, rating, reviews, hours, coordinates) for a keyword. | read |
| `google_rank_check` | 구글 검색 순위 확인 | Google rank check: find where a domain ranks (1-100) in Google results for a keyword. | read |
| `google_lens_search` | 구글 렌즈 검색(이미지로 검색) | Reverse image search: upload an image and get visually matching web pages and labels. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
