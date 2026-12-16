# APICK 쿠팡 상품 조회

**Coupang product by URL or product id: title, prices, discount, rating, reviews, stock, seller,....**

쿠팡 상품 주소 또는 상품번호로 상품명·정가·판매가·할인율·평점·리뷰 수·재고·판매자·옵션·카테고리·이미지를 조회합니다. item_id·vendor_item_id로 특정 옵션을 고정 조회할 수 있고 관측 시각(observed_at)·캐시 여부(is_cached)를 돌려줍니다. 품절 상품도 정상 응답이며 과금됩니다(is_in_stock false, 판매가 빈 값 가능).

- Endpoint: `https://apick.app/mcp/coupang-product` (Streamable HTTP)
- Registry: `app.apick/coupang-product`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-coupang-product https://apick.app/mcp/coupang-product \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-coupang-product": {
      "url": "https://apick.app/mcp/coupang-product",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `coupang_product` | 쿠팡 상품 조회 | Coupang product by URL or product id: title, prices, discount, rating, reviews, stock, seller, options, categories, images, option pinning by item_id/vendor_item_id, observation time and cache flag. Sold-out items... | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
