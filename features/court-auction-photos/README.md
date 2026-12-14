# APICK 법원 경매 물건 사진

**Get all original-resolution photos of a Korean court auction item..**

법원 경매 물건의 사진 전 장(원본 해상도) 목록과 내려받기 주소를 받습니다. 준비된 사진이 있으면 바로 photos[](seq·mime·bytes·sha256·url)를, 아직 없으면 202 와 job_id 를 돌려주며 court_auction_jobs_status 로 완료를 확인합니다. 준비 실패·시간 초과는 전액 환불됩니다.

- Endpoint: `https://apick.app/mcp/court-auction-photos` (Streamable HTTP)
- Registry: `app.apick/court-auction-photos`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-court-auction-photos https://apick.app/mcp/court-auction-photos \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-court-auction-photos": {
      "url": "https://apick.app/mcp/court-auction-photos",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `court_auction_photos` | 법원 경매 물건 사진 | Get all original-resolution photos of a Korean court auction item. | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
