# APICK Social Profiles

**Public Instagram, X and LinkedIn profiles, posts, company pages and job postings.**

인스타그램·X(트위터) 공개 프로필·게시물, 링크드인 회사·채용공고.

- Endpoint: `https://apick.app/mcp/social-profiles` (Streamable HTTP)
- Registry: `app.apick/social-profiles`
- Tools: **6**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-social-profiles https://apick.app/mcp/social-profiles \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-social-profiles": {
      "url": "https://apick.app/mcp/social-profiles",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 6개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `instagram_profile` | 인스타그램 프로필 조회 | Instagram public profile: followers, following, posts count, bio, verification and the 12 latest posts. | read |
| `instagram_post` | 인스타그램 게시물·릴스 조회 | Instagram post or reel by URL: likes, comments count, views, caption, hashtags and media URLs. | read |
| `x_profile` | X 프로필 조회 | X (Twitter) public profile: followers, following, posts count, bio, verification and recent posts with engagement. X | read |
| `x_post` | X 게시물 조회 | X (Twitter) post by URL: text, time, likes, reposts, replies, views, hashtags and media URLs. X | read |
| `linkedin_company` | 링크드인 회사 조회 | LinkedIn company page by URL: name, about, industries, company size, headquarters, followers, employees and updates. | read |
| `linkedin_job` | 링크드인 채용공고 조회 | LinkedIn job posting by URL: title, company, location, employment type, seniority, industries, description, posted date and applicants. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
