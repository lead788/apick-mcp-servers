# APICK 학교 기본정보·위치 조회

**APICK Korean API: apt school.**

학교명(최대 10개)으로 NEIS 기본정보(주소·전화·홈페이지·설립 구분)를 돌려줍니다. 교육청 API가 일시 오류면 VWorld 장소 검색으로 주소·좌표만 대신 돌려줍니다. 통학구역·배정 정보는 포함하지 않습니다. 학군, 학교, 부동산.

- Endpoint: `https://apick.app/mcp/apt-school` (Streamable HTTP)
- Registry: `app.apick/apt-school`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-apt-school https://apick.app/mcp/apt-school \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-apt-school": {
      "url": "https://apick.app/mcp/apt-school",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `apt_school` | 학교 기본정보·위치 조회 | 학교명(최대 10개)으로 NEIS 기본정보(주소·전화·홈페이지·설립 구분)를 돌려줍니다. 교육청 API가 일시 오류면 VWorld 장소 검색으로 주소·좌표만 대신 돌려줍니다. 통학구역·배정 정보는 포함하지 않습니다. 학군, 학교, 부동산. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
