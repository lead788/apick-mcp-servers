# APICK Property Registry

**Korean real estate and corporate registry search, issuance jobs and document verification.**

부동산·법인 등기부등본을 검색·열람·발급하고 발급 문서의 진위를 확인합니다.

- Endpoint: `https://apick.app/mcp/property-registry` (Streamable HTTP)
- Registry: `app.apick/property-registry`
- Tools: **25**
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

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 25개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `registry_doc_verify` | 등기·증명서 발급확인 | Verify an issued Korean registration certificate by the verification number printed on it. | read |
| `registry_pdf_parse` | 등기부등본 PDF 분석 | Extract structured JSON from a Korean real estate or corporate registry certificate PDF. | read |
| `registry_realestate_search` | 부동산 등기 검색 | Find real estate registry targets in Korea by road/lot address or 14-digit property number. | read |
| `registry_corporate_search` | 법인 등기 검색 | Find corporate registry targets in Korea by 13-digit corporate registration number, 10-digit business number, or company name. | read |
| `registry_realestate_jobs_create` | 부동산 등기 열람·발급 | View and issue a real estate registry certificate in one call. | action |
| `registry_corporate_jobs_create` | 법인 등기 열람·발급 | View and issue a corporate registry certificate in one call. | action |
| `registry_risk` | 등기부등본 위험 분석 | Analyze a Korean real estate registry certificate text for risk. | read |
| `registry_owner_match` | 등기부 현재 소유자 일치 확인 | Check whether a given name is a current owner on an already-issued Korean real-estate registry document. | read |
| `registry_secured_rights` | 근저당·전세권 잔존 확인(금액 합계) | Check an already-issued Korean real-estate registry for un-cancelled mortgages, jeonse or lease rights and sum their registered amounts. | read |
| `registry_restrictions` | 압류·가압류·경매 잔존 확인 | Check an already-issued Korean real-estate registry for un-cancelled seizures, provisional seizures, injunctions, auction orders or provisional registrations. | read |
| `registry_trust_check` | 신탁 등기 여부 확인 | Check an already-issued Korean real-estate registry for an un-cancelled trust registration (yes/no). | read |
| `registry_shared_ownership` | 공유(지분) 소유 여부 확인 | Check from an already-issued Korean real-estate registry whether the property is co-owned in shares, and how many holders there are. | read |
| `pkg_jeonse_registry_check` | 전세 계약 전 등기부 점검 묶음 | One-call pre-lease check on an already-issued Korean real-estate registry: owner match, mortgages/jeonse, seizures/auction. | read |
| `pkg_sale_registry_check` | 매매 계약 전 등기부 점검 묶음 | One-call pre-purchase check on an already-issued Korean real-estate registry: owner match, mortgages, seizures, trust registration and co-ownership. | read |
| `registry_ai_analysis` | 등기부등본 AI 권리분석 | Analyze a Korean real estate registry certificate for auction rights. | action |
| `registry_realestate_ai` | 부동산 등기 열람 + AI 권리분석 | View a Korean real estate registry and analyze its rights in two steps. 1 | action |
| `court_auction_rights_ai_request` | 경매 물건 권리분석 요청(등기 직접 입력) | Start an AI rights analysis of a Korean court auction item using registries the user already has. | action |
| `court_auction_rights_ai_result` | 경매 물건 권리분석 결과(등기 직접 입력) | Get the result of court_auction_rights_ai_request. | action |
| `court_auction_total_ai_request` | 경매 물건 토탈 권리분석 요청(등기 발급 포함) | Start a full AI rights analysis of a Korean court auction item, including registry retrieval. | action |
| `court_auction_total_ai_result` | 경매 물건 토탈 권리분석 결과(등기 발급 포함) | Get the result of court_auction_total_ai_request. | action |
| `iros_monitor_register` | 등기 변동 모니터링 등록 | Register a Korean real estate or corporate registry for daily change monitoring. | action |
| `iros_monitor_status` | 등기 변동 모니터링 상태 | Get the status and detected changes of one Korean registry monitoring target. iros_monitor_register | read |
| `iros_monitor_changed` | 등기 변동 감지 대상 목록 | List Korean registry monitoring targets with detected changes. | read |
| `iros_monitor_list` | 등기 변동 모니터링 목록 | List all of my Korean registry monitoring targets. | read |
| `registry_case_status` | 등기신청사건 처리현황 | Check the processing status of a real estate or corporate registration application in Korea once, without a receipt number. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
