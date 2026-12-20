# APICK 매물 정보 자동완성

**APICK Korean API: building profile autofill.**

Auto-fill Korean building listing fields (floors, households, parking, elevators, structure, approval date) from the building register in one call. PNU 하나로 건축물대장 표제부와 기본개요를 조회해 매물 등록에 필요한 층수·세대·가구수·주차·승강기·구조·사용승인일을 한 묶음으로 채워 줍니다. 부속건축물은 빼고 동별로 정리합니다. 표제부 또는 기본개요 중 하나라도 읽히면 과금되고, 둘 다 읽히지 않으면 과금되지 않습니다. 기본개요 조회를 두 번 부르지 않습니다. 표제부와 기본개요를 각각 한 번씩만 조회합니다. 동이 여럿이면 전체 동을 detail.buildings 에 담아 돌려줍니다.

- Endpoint: `https://apick.app/mcp/building-profile-autofill` (Streamable HTTP)
- Registry: `app.apick/building-profile-autofill`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-building-profile-autofill https://apick.app/mcp/building-profile-autofill \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-building-profile-autofill": {
      "url": "https://apick.app/mcp/building-profile-autofill",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `building_profile_autofill` | 매물 정보 자동완성 | Auto-fill Korean building listing fields (floors, households, parking, elevators, structure, approval date) from the building register in one call. PNU | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
