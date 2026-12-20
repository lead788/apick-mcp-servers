# APICK 제재명단 조회(AML 스크리닝)

**Screen a name against public sanctions lists for AML / counterparty due diligence..**

이름·생년월일·국가를 공개 제재명단과 비교해 제재 대상일 가능성(status: possible_match·weak_match·no_match)과 후보 목록을 안내합니다. 법적 판단이나 제재 대상 확정이 아니며 동명이인일 수 있습니다. 조회가 정상적으로 끝나면 결과 건수와 관계없이 60P가 차감되고, 입력 오류·자료 준비 중 오류로 data.error 가 오면 0P입니다.

- Endpoint: `https://apick.app/mcp/sanctions-screening` (Streamable HTTP)
- Registry: `app.apick/sanctions-screening`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-sanctions-screening https://apick.app/mcp/sanctions-screening \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-sanctions-screening": {
      "url": "https://apick.app/mcp/sanctions-screening",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `sanctions_screening` | 제재명단 조회(AML 스크리닝) | Screen a name against public sanctions lists for AML / counterparty due diligence. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
