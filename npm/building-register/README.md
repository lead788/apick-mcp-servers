# apick-mcp-building-register

**Korean building register lookup by address or parcel.** — APICK Building Register

주소·지번으로 건축물대장(표제부·층별·전유부 등)을 조회하고, 건물 용도·노후·전유면적·지역지구·내진설계·소유자 일치를 예/아니오로 판정합니다. 건축물대장 등본·초본, 토지(임야)대장 등본, 지적도·임야도 등본(PDF)도 이용자 인증 없이 발급합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/building-register` (21 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-building-register": {
      "command": "npx",
      "args": ["-y", "apick-mcp-building-register"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/building-register` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
