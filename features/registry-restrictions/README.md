# APICK 압류·가압류·경매 잔존 확인

**Check an already-issued Korean real-estate registry for un-cancelled seizures, provisional....**

이미 발급받은 부동산 등기부로 말소되지 않은 압류·가압류·가처분·경매개시결정·가등기가 있는지 판정합니다. 신탁 등기가 있으면 따로 알려 줍니다. 전세·매매 계약 전 위험 확인에 씁니다. 등기부를 다시 발급하지 않습니다. 이미 발급받은 등기부를 다시 쓰므로 등기부 발급 비용은 따로 들지 않고 판정 1건만 과금됩니다. 없음(아니오)도 판정이 정상으로 끝났으므로 과금됩니다. 작업을 찾지 못했거나 요약을 읽지 못하면 과금되지 않습니다. 신탁 등기는 처분 제한 판정과 별도로 detail.trust 로 알려 줍니다.

- Endpoint: `https://apick.app/mcp/registry-restrictions` (Streamable HTTP)
- Registry: `app.apick/registry-restrictions`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-registry-restrictions https://apick.app/mcp/registry-restrictions \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-registry-restrictions": {
      "url": "https://apick.app/mcp/registry-restrictions",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `registry_restrictions` | 압류·가압류·경매 잔존 확인 | Check an already-issued Korean real-estate registry for un-cancelled seizures, provisional seizures, injunctions, auction orders or provisional registrations. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
