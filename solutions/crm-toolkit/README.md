# APICK CRM Toolkit

CRM·영업관리 개발 도구. 조건별 기업 검색, 고객사 상세 보강, 소식·채용 신호, 연락처 유효성 검사와 지도 표시를 연결합니다.

**도구 18개** · MCP `https://apick.app/mcp/crm-toolkit` · Registry `app.apick/crm-toolkit`

## 이런 화면을 만들 때 씁니다

| 업무 화면 | 하는 일 | 도구 |
| --- | --- | --- |
| 리드 발굴 | 업종·지역·반경·규모 조건 검색 | `biz_search` `biz_search_region` `biz_search_nearby` `biz_search_scale` `biz_package_lead` |
| 고객사 상세 | 사업자 상세, 기업 분석, 소식, 채용 신호 | `biz_detail` `biz_package_company` `company_bid_bundle` `corporate_disclosure_bundle` `company_news` `hiring_signal` |
| 연락처 정제 | 이메일·전화 유효성, 스팸 번호 | `check_email_valid` `email_risk_batch` `check_phone_valid` `check_spam_number` |
| 방문 동선·지도 | 주소 정제와 좌표 | `geo_address_cleanup` `geocode` `address_geo_bundle` |

## 1. 코딩 에이전트에 MCP 연결

```bash
claude mcp add --transport http apick-crm-toolkit https://apick.app/mcp/crm-toolkit \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-crm-toolkit": {
      "url": "https://apick.app/mcp/crm-toolkit",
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
npx skills add lead788/apick-mcp-servers --skill apick-crm-toolkit
```
```
/plugin marketplace add lead788/apick-mcp-servers
/plugin install apick-crm-toolkit@apick
```

## 4. 연동 코드

- [examples/apick.mjs](examples/apick.mjs) — Node.js 18+
- [examples/apick.py](examples/apick.py) — Python 3.9+

두 예제 모두 **무료 테스트 경로**로 먼저 실행됩니다(고정 예시 응답, 포인트 차감 없음). 실제 조회는 `APICK_LIVE=1` 로 켭니다.

```bash
APICK_API_KEY=... node examples/apick.mjs
```

연동 가이드: https://apick.app/dev_guide/mcp · [다른 업무 묶음](../README.md)
