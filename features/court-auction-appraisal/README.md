# APICK 법원 경매 감정평가서

**Get the Korean court auction appraisal report (original PDF) and the appraisal breakdown (land,....**

법원 경매 물건의 감정평가서 원본 PDF 와 감정가 내역(토지·건물·제시외 금액·비율·가격시점·감정평가 요점)을 받습니다. data.appraisal.registry_ai_input 은 등기부 AI 권리분석 appraisal 입력에 그대로 넣을 수 있습니다. 준비된 결과가 있으면 바로 bundle_url 과 함께, 아직 없으면 202 와 job_id 를 돌려주며 court_auction_appraisal_status 로 완료를 확인합니다. 감정평가서 묶음 ZIP 내려받기는 합계 10MB 이하는 30P, 초과분은 10MB 단위마다 10P가 추가됩니다. 공개 기간 밖이거나 사건이 없으면 접수하지 않아 과금되지 않습니다.

- Endpoint: `https://apick.app/mcp/court-auction-appraisal` (Streamable HTTP)
- Registry: `app.apick/court-auction-appraisal`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-court-auction-appraisal https://apick.app/mcp/court-auction-appraisal \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-court-auction-appraisal": {
      "url": "https://apick.app/mcp/court-auction-appraisal",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `court_auction_appraisal` | 법원 경매 감정평가서 | Get the Korean court auction appraisal report (original PDF) and the appraisal breakdown (land, building and extra-building amounts, ratios, price date, appraisal points). | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
