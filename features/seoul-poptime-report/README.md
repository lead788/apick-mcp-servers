# APICK 골목상권 피크타임 리포트

**Report peak-hour living population for a Seoul administrative district..**

서울 행정동의 하루 24시간 생활인구를 집계해 피크 시간대와 상위 3개 구간을 예/아니오 봉투로 답합니다. 출근·점심·퇴근·심야 상권 운영 판단에 씁니다. 시간대별 생활인구를 집계했으면 과금됩니다. 해당 날짜 자료가 없으면 과금되지 않습니다.

- Endpoint: `https://apick.app/mcp/seoul-poptime-report` (Streamable HTTP)
- Registry: `app.apick/seoul-poptime-report`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-seoul-poptime-report https://apick.app/mcp/seoul-poptime-report \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-seoul-poptime-report": {
      "url": "https://apick.app/mcp/seoul-poptime-report",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `seoul_poptime_report` | 골목상권 피크타임 리포트 | Report peak-hour living population for a Seoul administrative district. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
