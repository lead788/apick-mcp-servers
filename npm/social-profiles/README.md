# apick-mcp-social-profiles

**Public Instagram, X and LinkedIn profiles, posts, company pages and job postings.** — APICK Social Profiles

인스타그램·X(트위터) 공개 프로필·게시물, 링크드인 회사·채용공고.

stdio MCP bridge for the remote server `https://apick.app/mcp/social-profiles` (6 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-social-profiles": {
      "command": "npx",
      "args": ["-y", "apick-mcp-social-profiles"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/social-profiles` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
