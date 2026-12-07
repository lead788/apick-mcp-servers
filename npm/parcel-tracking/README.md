# apick-mcp-parcel-tracking

**Korean and international parcel tracking across 30+ carriers with auto carrier detection.** — APICK Parcel Tracking

택배사 30여 곳의 배송을 조회하고, 택배사를 모를 때 송장번호로 자동 판별합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/parcel-tracking` (2 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-parcel-tracking": {
      "command": "npx",
      "args": ["-y", "apick-mcp-parcel-tracking"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/parcel-tracking` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
