# APICK 등기신청사건 처리현황

**Check the processing status of a real estate or corporate registration application in Korea....**

등기사항증명서의 부동산고유번호 14자리·소유자 성명과 사용자 본인의 등기소 계정, 또는 법인등록번호로 최근 2개월 안에 접수된 등기신청사건의 처리현황을 조회합니다. 계정은 사용자가 직접 준 값만 쓰고, 틀리면 자동으로 다시 시도하지 마세요. 같은 등기소 계정으로는 5초에 한 번만 조회할 수 있고(초과 시 429), 같은 조회는 3시간 동안 앞선 결과(is_cached=true)가 옵니다. 짧은 시간에 지나치게 조회하면 등기소가 계정의 검색을 차단할 수 있으며, 차단되면 search_limited=true와 안내 문구가 오고 이때도 차감됩니다(사건 없음이 아님). 조회가 정상적으로 끝나면 결과 건수와 관계없이 60P가 차감되고, 입력 오류·일시 실패로 data.error 가 오면 0P입니다. 반복 감시가 필요하면 등기 변동 모니터링 상품을 이용하세요.

- Endpoint: `https://apick.app/mcp/registry-case-status` (Streamable HTTP)
- Registry: `app.apick/registry-case-status`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-registry-case-status https://apick.app/mcp/registry-case-status \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-registry-case-status": {
      "url": "https://apick.app/mcp/registry-case-status",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `registry_case_status` | 등기신청사건 처리현황 | Check the processing status of a real estate or corporate registration application in Korea once, without a receipt number. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
