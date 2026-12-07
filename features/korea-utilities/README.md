# APICK Korea Utilities

**Korean public holidays, iOS app reviews and APICK account balance check.**

공휴일·대체공휴일, iOS 앱 정보와 리뷰, 내 에이픽 계정 잔액 확인.

- Endpoint: `https://apick.app/mcp/korea-utilities` (Streamable HTTP)
- Registry: `app.apick/korea-utilities`
- Tools: **3**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-korea-utilities https://apick.app/mcp/korea-utilities \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-korea-utilities": {
      "url": "https://apick.app/mcp/korea-utilities",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 3개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `holiday_info` | 공휴일 조회 | Look up Korean public holidays for a given year and month. | read |
| `app_reviews` | 앱 리뷰 조회 | Get iOS app metadata and customer reviews by numeric app id. iOS | read |
| `info` | 계정 정보 조회 | Check your APICK account balance and status. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
