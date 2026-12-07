# apick-mcp-google-lens-search

**Reverse image search: upload an image and get visually matching web pages and labels.** — APICK 구글 렌즈 검색(이미지로 검색)

이미지 파일을 업로드해 해당 이미지와 관련된 웹 페이지(링크·이미지·텍스트)와 라벨을 조회합니다. 이미지 형식 파일만 허용됩니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/google-lens-search` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-google-lens-search": {
      "command": "npx",
      "args": ["-y", "apick-mcp-google-lens-search"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/google-lens-search` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
