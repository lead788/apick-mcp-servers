# APICK 개인통관고유부호 조회

**APICK Korean API: get pccc.**

Retrieve a Korean Personal Customs Clearance Code (PCCC) by transaction ID. req_pccc 로 받은 tx_id 를 입력하면 처리 상태를 확인합니다. 아직 승인 전이면 status 는 pending, message 는 "인증 대기중입니다." 이며 과금되지 않습니다. 승인이 끝나면 개인통관고유부호·주소와 함께 조회 완료 시각 checked_at 을 반환합니다. 요금은 req_pccc 때 결제되어 결과는 1회 무료이고, 같은 결과를 다시 받으면 2회부터 회당 20P 입니다. 발급된 부호가 없으면 message 는 "조회된 개인통관고유부호가 없습니다." 입니다. 받은 결과는 저장하고 반복 호출하지 마세요.

- Endpoint: `https://apick.app/mcp/get-pccc` (Streamable HTTP)
- Registry: `app.apick/get-pccc`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-get-pccc https://apick.app/mcp/get-pccc \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-get-pccc": {
      "url": "https://apick.app/mcp/get-pccc",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `get_pccc` | 개인통관고유부호 조회 | Retrieve a Korean Personal Customs Clearance Code (PCCC) by transaction ID. req_pccc | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
