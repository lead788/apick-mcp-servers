# APICK 이미지 대량 작업 생성

**APICK Korean API: image batch create.**

이미지 1~50장의 비동기 생성 또는 편집 작업을 접수합니다. model 생략 시 품질별 장당 고정가(기본 40P·고급 350P·최고급 1,400P), 지정 시 견적 단가가 적용되며 장수만큼 선차감하고 실패한 장은 환급합니다. 같은 요청도 매번 새 작업으로 접수하며, 접수 후에는 취소할 수 없습니다.

- Endpoint: `https://apick.app/mcp/image-batch-create` (Streamable HTTP)
- Registry: `app.apick/image-batch-create`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-image-batch-create https://apick.app/mcp/image-batch-create \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-image-batch-create": {
      "url": "https://apick.app/mcp/image-batch-create",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `image_batch_create` | 이미지 대량 작업 생성 | 이미지 1~50장의 비동기 생성 또는 편집 작업을 접수합니다. model 생략 시 품질별 장당 고정가(기본 40P·고급 350P·최고급 1,400P), 지정 시 견적 단가가 적용되며 장수만큼 선차감하고 실패한 장은 환급합니다. 같은 요청도 매번 새 작업으로 접수하며, 접수 후에는 취소할 수 없습니다. | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
