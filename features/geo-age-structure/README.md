# APICK 연령구조·고령화

**Assess aging structure of a district from public population statistics..**

행정동 인구 통계에서 노령화지수·노년부양비·평균연령을 읽어 고령화 정도를 예/아니오 봉투로 답합니다. 상권·복지·부동산 입지 분석에 씁니다. 연령구조 통계를 읽었으면 과금됩니다. 해당 지역 통계가 없으면 과금되지 않습니다.

- Endpoint: `https://apick.app/mcp/geo-age-structure` (Streamable HTTP)
- Registry: `app.apick/geo-age-structure`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-geo-age-structure https://apick.app/mcp/geo-age-structure \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-geo-age-structure": {
      "url": "https://apick.app/mcp/geo-age-structure",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `geo_age_structure` | 연령구조·고령화 | Assess aging structure of a district from public population statistics. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
