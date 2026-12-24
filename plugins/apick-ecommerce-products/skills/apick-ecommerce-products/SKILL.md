---
name: apick-ecommerce-products
description: "아마존·쿠팡 상품 상세(가격·옵션·평점)를 조회합니다. Use when the user asks for: 아마존상품, 쿠팡상품, 상품가격. (APICK MCP: Amazon and Coupang product detail lookup)"
---

# APICK Ecommerce Products

아마존·쿠팡 상품 상세(가격·옵션·평점)를 조회합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-ecommerce-products https://apick.app/mcp/ecommerce-products \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `amazon_product`, `coupang_product`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `amazon_product` — 아마존 상품 정보 조회
- `coupang_product` — 쿠팡 상품 조회

## 입력과 호출 예시

### `amazon_product` — 아마존 상품 정보 조회

Amazon product by URL or ASIN: title, price, rating, reviews count, availability, seller, features, images. 아마존 상품 주소 또는 ASIN 으로 상품명·가격·평점·리뷰 수·재고·판매자·특징·이미지를 조회합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `url` | string | 선택 | 아마존 상품 주소 (/dp/ASIN 형식, url 또는 asin 중 하나 필수) |
| `asin` | string | 선택 | ASIN 10자리 (미국 아마존 기준) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/amazon_product \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"url":"<url>"}'
```

### `coupang_product` — 쿠팡 상품 조회

Coupang product by URL or product id: title, prices, discount, rating, reviews, stock, seller, options, categories, images, option pinning by item_id/vendor_item_id, observation time and cache flag. Sold-out items are returned and billed (is_in_stock false, price may be empty). 쿠팡 상품 주소 또는 상품번호로 상품명·정가·판매가·할인율·평점·리뷰 수·재고·판매자·옵션·카테고리·이미지를 조회합니다. item_id·vendor_item_id로 특정 옵션을 고정 조회할 수 있고 관측 시각(observed_at)·캐시 여부(is_cached)를 돌려줍니다. 품절 상품도 정상 응답이며 과금됩니다(is_in_stock false, 판매가 빈 값 가능).

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `url` | string | 선택 | 쿠팡 상품 주소 (/vp/products/ 형식, url 또는 product_id 중 하나 필수, 쿼리 itemId·vendorItemId 로 옵션 고정 가능) |
| `product_id` | string | 선택 | 쿠팡 상품번호 (숫자) |
| `item_id` | string | 선택 | 고정 조회할 옵션 itemId (5~20자리 숫자) |
| `vendor_item_id` | string | 선택 | 고정 조회할 판매자 옵션번호 vendorItemId (5~20자리 숫자) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/coupang_product \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"url":"<url>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
