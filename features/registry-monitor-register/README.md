# APICK 등기 변동 모니터링 등록

**Register a Korean real estate or corporate registry for daily change monitoring..**

부동산(target_type=realestate: lot_no 부동산고유번호 + owner_name 소유자명 + 사용자 본인의 등기소 회원 계정 login_id·login_pw) 또는 법인(target_type=corporation: corp_reg_no 법인등록번호 또는 corp_biz_no 사업자등록번호)을 등록하면 매일 등기 변동을 확인하고 변동 시 알립니다. 기간(duration_days, 2~1000일) 이용료를 등록 때 한 번에 결제하며 중도에 멈출 수 없으므로 반드시 사용자에게 기간과 금액을 확인한 뒤 호출하세요. 결과는 iros_monitor_status·iros_monitor_changed 로 확인합니다.

- Endpoint: `https://apick.app/mcp/registry-monitor-register` (Streamable HTTP)
- Registry: `app.apick/registry-monitor-register`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-registry-monitor-register https://apick.app/mcp/registry-monitor-register \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-registry-monitor-register": {
      "url": "https://apick.app/mcp/registry-monitor-register",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `iros_monitor_register` | 등기 변동 모니터링 등록 | Register a Korean real estate or corporate registry for daily change monitoring. | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
