# apick-mcp-pccc

**Request simple authentication (KakaoTalk, Toss, PASS, etc.) to retrieve a Korean Personal...** — APICK 개인통관고유부호 인증 요청

이름, 생년월일, 휴대전화번호와 간편인증 방식을 입력하면 해당 휴대폰으로 인증 요청이 발송되고, 응답을 기다리지 않고 tx_id 를 즉시 반환합니다. 인증 요청이 실제 발송된 접수 시점에 과금되며, 이미 대기 중인 요청을 다시 보내면 재발송 없이 기존 tx_id 를 반환하고 과금되지 않습니다. 사용자가 휴대폰에서 승인한 뒤 get_pccc 에 tx_i...

stdio MCP bridge for the remote server `https://apick.app/mcp/pccc` (2 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-pccc": {
      "command": "npx",
      "args": ["-y", "apick-mcp-pccc"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/pccc` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
