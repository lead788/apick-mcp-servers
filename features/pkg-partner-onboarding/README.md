# APICK 거래처 온보딩 점검 묶음(영업·대표자·제재)

**One-call Korean business partner onboarding check: active status, representative name match and....**

사업자등록번호와 대표자 이름으로 정상 영업(휴·폐업 아님), 대표자 일치, 공공조달 부정당제재 여부를 한 번에 판정합니다. 단품으로 따로 부르는 것보다 저렴하고, 판정하지 못한 항목은 과금하지 않습니다. 세 항목이 모두 판정되면 묶음 가격, 일부만 판정되면 판정된 항목만큼만 과금됩니다. 모두 실패하면 과금되지 않습니다. summary.flagged 에 위험으로 나온 항목 키가 들어 있습니다(휴·폐업, 대표자 불일치, 제재 있음).

- Endpoint: `https://apick.app/mcp/pkg-partner-onboarding` (Streamable HTTP)
- Registry: `app.apick/pkg-partner-onboarding`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-pkg-partner-onboarding https://apick.app/mcp/pkg-partner-onboarding \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-pkg-partner-onboarding": {
      "url": "https://apick.app/mcp/pkg-partner-onboarding",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `pkg_partner_onboarding` | 거래처 온보딩 점검 묶음(영업·대표자·제재) | One-call Korean business partner onboarding check: active status, representative name match and public-procurement debarment. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
