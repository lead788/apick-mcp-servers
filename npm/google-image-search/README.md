# apick-mcp-google-image-search

**Google image search by keyword: return image results (image URL, source link, title).** — APICK 구글 이미지 검색(키워드로 검색)

특정 키워드의 구글 이미지 검색 결과(이미지 URL·게시 페이지 링크·제목)를 조회합니다. page 로 결과 페이지를 넘겨 가며 조회할 수 있습니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/google-image-search` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-google-image-search": {
      "command": "npx",
      "args": ["-y", "apick-mcp-google-image-search"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/google-image-search` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
