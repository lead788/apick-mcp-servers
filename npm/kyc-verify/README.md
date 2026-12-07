# apick-mcp-kyc-verify

**Verify identity with an ID photo and a short selfie video or photo: ID screen-capture/editor...** — APICK eKYC 본인확인

신분증 사진과 좌우로 고개를 돌린 짧은 촬영 영상(또는 사진)으로 신분증 위조·화면 캡처, 실제 사람의 움직임, 신분증 얼굴과의 일치를 한 번에 판정합니다. 촬영 세션(/rest/kyc_session) 서명이 필요합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/kyc-verify` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-kyc-verify": {
      "command": "npx",
      "args": ["-y", "apick-mcp-kyc-verify"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/kyc-verify` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
