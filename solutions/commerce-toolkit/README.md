# APICK Commerce Toolkit

쇼핑몰·주문 관리 개발 도구. 배송 조회, 주문자 연락처·주소 검사, 정산 계좌와 판매자 확인, 거래명세 파일 생성, 웹훅 서명 검증을 연결합니다.

**도구 13개** · MCP `https://apick.app/mcp/commerce-toolkit` · Registry `app.apick/commerce-toolkit`

## 이런 화면을 만들 때 씁니다

| 업무 화면 | 하는 일 | 도구 |
| --- | --- | --- |
| 배송 현황 | 송장번호 조회·택배사 자동 판별 | `parcel_tracking` `parcel_tracking_auto` |
| 주문 접수 | 연락처·주소 검사 | `check_phone_valid` `check_email_valid` `check_spam_number` `search_juso` `geo_address_cleanup` |
| 입점·정산 | 통신판매 신고, 사업자 상태, 정산 계좌 확인 | `ecommerce_registration` `biz_invoice_ready` `account_holder_match` |
| 거래명세·내보내기 | 엑셀·PDF 생성 | `json_to_excel` `html_to_pdf` |
| 알림 수신 보안 | 웹훅 서명 검증 | `webhook_signature_verify` |

## 1. 코딩 에이전트에 MCP 연결

```bash
claude mcp add --transport http apick-commerce-toolkit https://apick.app/mcp/commerce-toolkit \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-commerce-toolkit": {
      "url": "https://apick.app/mcp/commerce-toolkit",
      "headers": {"Authorization":"Bearer ${APICK_API_KEY}"}
    }
  }
}
```

인증키는 [apick.app](https://apick.app) 가입 후 발급합니다(가입 시 1,000포인트 무료). `tools/list` 는 키 없이 동작합니다.

## 2. 지시문 붙이기

[AGENTS.md](AGENTS.md) 내용을 프로젝트의 `AGENTS.md` 또는 `CLAUDE.md` 에 붙여 넣으면, 에이전트가 업무 화면에 맞는 도구를 고르고 키·과금·개인정보 규칙을 지키며 코드를 씁니다.

## 3. 스킬로 설치

```bash
npx skills add lead788/apick-mcp-servers --skill apick-commerce-toolkit
```
```
/plugin marketplace add lead788/apick-mcp-servers
/plugin install apick-commerce-toolkit@apick
```

## 4. 연동 코드

- [examples/apick.mjs](examples/apick.mjs) — Node.js 18+
- [examples/apick.py](examples/apick.py) — Python 3.9+

두 예제 모두 **무료 테스트 경로**로 먼저 실행됩니다(고정 예시 응답, 포인트 차감 없음). 실제 조회는 `APICK_LIVE=1` 로 켭니다.

```bash
APICK_API_KEY=... node examples/apick.mjs
```

연동 가이드: https://apick.app/dev_guide/mcp · [다른 업무 묶음](../README.md)
