# apick-skills — Agent Skills + MCP for every APICK API

**1121 Agent Skills** (`SKILL.md`) for the [APICK](https://apick.app) Korean data & AI API platform — one per feature, product and service, plus the `apick` router skill. Each skill tells the agent which tool to use, its inputs, and how to call it over **MCP** or plain **REST**.

에이픽의 모든 서비스를 스킬로 담은 통합 패키지입니다. 서비스마다 MCP 서버(`https://apick.app/mcp/<slug>`)와 REST 호출법이 같이 들어 있습니다. 이 패키지에는 서버 코드·인증키가 없습니다. **인증키는 https://apick.app 에서 직접 발급**(가입 시 1,000포인트 무료)받아 환경변수 `APICK_API_KEY` 로 씁니다.

## Install / 설치

```bash
npx apick-skills list                      # 스킬 목록 (검색: list web)
npx apick-skills install apick apick-web-reader apick-biz-detail   # ~/.claude/skills 에 설치
npx apick-skills install --all             # 전체 설치
npx apick-skills install apick-web-crawl --project   # 현재 프로젝트 .claude/skills 에 설치
npx apick-skills mcp apick-web-reader      # 이 서비스의 MCP 연결 명령 출력
```

Other ways / 다른 방법:

```bash
npx skills add lead788/apick-mcp-servers --skill apick-web-reader     # skills CLI
```
```
/plugin marketplace add lead788/apick-mcp-servers                     # Claude Code plugins (skill + MCP)
/plugin install apick-all@apick
```

## Get a key / 인증키

1. https://apick.app 가입 → 마이페이지 → API 인증키
2. `export APICK_API_KEY=...` (Windows: `setx APICK_API_KEY ...`)
3. 키는 요청 헤더 `Authorization: Bearer $APICK_API_KEY` 로만 보냅니다. 코드·저장소에 넣지 마세요.

## Highlights / 대표 스킬

| Skill | 하는 일 |
| --- | --- |
| `apick` | 전체 1036개 도구 길잡이 |
| `apick-web-reader` · `apick-web-scrape` | URL → 깨끗한 Markdown (Jina Reader·Firecrawl scrape 대체, 한국어 사이트·EUC-KR 대응) |
| `apick-web-crawl` · `apick-web-map` | 사이트 전체 탐색·URL 지도 |
| `apick-web-search` · `apick-web-research` | 네이버·다음·구글 검색, 출처 포함 딥 리서치 |
| `apick-web-llmstxt` | 사이트 llms.txt 생성 |
| `apick-biz-detail` | 사업자등록번호 조회 |
| `apick-account-realname` | 계좌 예금주 확인 |
| `apick-ocr` | 이미지·문서 글자 인식 |

전체 목록은 `npx apick-skills list` 또는 [skills.json](skills.json) 을 보세요.

## License

MIT
