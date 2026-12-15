# APICK Property Registry

**Korean real estate and corporate registry search, issuance jobs and document verification.**

부동산·법인 등기부등본을 검색·열람·발급하고 발급 문서의 진위를 확인합니다.

- Endpoint: `https://apick.app/mcp/property-registry` (Streamable HTTP)
- Registry: `app.apick/property-registry`
- Tools: **6**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-property-registry https://apick.app/mcp/property-registry \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-property-registry": {
      "url": "https://apick.app/mcp/property-registry",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 6개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `registry_doc_verify` | 등기·증명서 발급확인 | Verify an issued Korean registration certificate by the verification number printed on it. | read |
| `registry_realestate_search` | 부동산 등기 검색 | Find real estate registry targets in Korea by road/lot address or 14-digit property number. | read |
| `registry_corporate_search` | 법인 등기 검색 | Find corporate registry targets in Korea by 13-digit corporate registration number or 10-digit business number. | read |
| `registry_realestate_jobs_create` | 부동산 등기 열람·발급 | View and issue a real estate registry certificate in one call. | action |
| `registry_corporate_jobs_create` | 법인 등기 열람·발급 | View and issue a corporate registry certificate in one call. | action |
| `registry_risk` | 등기부등본 위험 분석 | Analyze a Korean real estate registry certificate text for risk. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
