---
name: apick-llm-text
description: "LLM 대화, 텍스트 요약, 문장 다듬기와 사용 가능한 모델 목록. Use when the user asks for: LLM, 텍스트요약, 문장교정, AI채팅. (APICK MCP: LLM chat, text summarization and Korean text polishing)"
---

# APICK LLM Text

LLM 대화, 텍스트 요약, 문장 다듬기와 사용 가능한 모델 목록.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-llm-text https://apick.app/mcp/llm-text \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `llm_models`, `llm_chat`, `llm_sessions`, `text_summary`, `text_polish`, `text_pronunciation` 외 4개.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `llm_models` — LLM 모델 카탈로그
- `llm_chat` — LLM 채팅
- `llm_sessions` — LLM 대화 세션 관리
- `text_summary` — 텍스트 요약 AI
- `text_polish` — 텍스트 다듬기 AI
- `text_pronunciation` — 한글 표기 정규화
- `doc_schema_extract` — 문서 스키마 값 추출
- `contract_clause_extract` — 계약 핵심 조항 추출
- `text_translate` — 텍스트 번역
- `text_embedding` — 텍스트 임베딩 벡터

## 입력과 호출 예시

### `llm_models` — LLM 모델 카탈로그

List available text-generation LLM models with per-token pricing and max context. 텍스트 생성 모델 카탈로그를 반환합니다. 각 모델의 1M 토큰당 input/output 단가(포인트), 계열·크기·멀티모달 여부·태그·추천 용도(use_cases)·max_context 를 한 응답에 포함합니다. llm_chat Tool의 model 입력값을 찾을 때 사용합니다. 무료입니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `family` | string | 선택 | 모델 계열 필터 (deepseek, qwen, glm, google, nvidia, llama, mistral, gpt-oss, moonshot, seed, mimo, phi) |
| `tag` | string | 선택 | 특수 태그 필터 — 'reasoning'(추론 특화) / 'coder'(코딩 특화) |
| `use_case` | string | 선택 | 추천 용도 필터 — 'general' / 'reasoning' / 'coding' / 'multimodal' / 'economy' |
| `multimodal` | boolean | 선택 | 멀티모달(이미지 이해) 지원 여부 필터 (true/false) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/llm/models \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `llm_chat` — LLM 채팅

Send a chat request to a selected LLM model and receive the assistant reply. 선택한 LLM 모델에 대화를 보내고 assistant 응답을 받습니다. 서버는 대화 히스토리를 보관하지 않는 stateless 방식 — 매 호출마다 전체 히스토리를 messages 로 전송하고, 응답의 compacted_messages 를 다음 턴의 messages 로 그대로 재사용합니다. 사용 가능한 모델은 llm_models Tool로 조회합니다. 한 요청 안에서 쓰인 토큰 사용량(긴 대화의 이전 내용을 정리하는 처리 포함)에 비례해 포인트가 차감됩니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `model` | string | 필수 | 모델 id (llm_models Tool로 조회 가능, 예: openai/gpt-oss-120b) |
| `messages` | array | 선택 | OpenAI 형식 [{role, content}] 배열. role 은 'system'/'user'/'assistant'. content 와 둘 중 하나는 필수, 동시 지정 시 messages 우선. 멀티턴 대화는 응답의 compacted_messages 를 다음 턴에 그대로 전송 |
| `content` | string | 선택 | 단발 입력 — 사용자 메시지 한 건만 보내는 간편 형태. messages 와 둘 중 하나는 필수 |
| `system` | string | 선택 | system 프롬프트 (역할·페르소나·정책·배경지식). 미지정 시 기본 한국어 어시스턴트 프롬프트가 적용됩니다 |
| `compact` | object | 선택 | 히스토리 압축 옵션 { strategy: 'none'(기본) / 'sliding_window' / 'relevance', window_pairs: 유지할 user/assistant 페어 수 (기본 10, 최소 1) }. relevance 는 최근 대화와 함께 최신 질문에 필요한 이전 대화를 골라 남긴다. 긴 대화의 input 토큰 누적 방지 |
| `temperature` | number | 선택 | 출력 다양성 0.0~2.0. 낮을수록 재현성, 높을수록 창의성 (미지정 시 모델 기본값) |
| `max_tokens` | integer | 선택 | 응답 최대 토큰. 미지정 시 모델 컨텍스트 기반 안전 상한으로 자동 설정, 명시한 값은 클램프 없이 그대로 적용 |
| `speed` | string | 선택 | 응답 속도/추론 깊이 — 'fast'(얕게, 빠름) / 'medium' / 'slow'(깊게, 느림). 한글 '빠름'/'중간'/'느림' 허용. 추론 특화 모델에서 효과가 큽니다 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/llm/chat \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"model":"<model>"}'
```

### `llm_sessions` — LLM 대화 세션 관리

Manage server-side LLM conversation sessions (create, list, get, reset, delete) so llm_chat can continue a conversation with only session_id and the new question. 대화 기록을 서버에 맡기는 세션을 만들고 목록·조회·초기화·삭제합니다. 세션을 만든 뒤 llm_chat 에 session_id 와 새 질문만 보내면 대화가 이어집니다. 세션 관리 자체는 무료입니다. delete 는 되돌릴 수 없습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `action` | string | 필수 | 할 일: create 생성·list 목록·get 조회·reset 대화 비우기·delete 삭제 |
| `session_id` | string | 선택 | get·reset·delete 에 필요한 세션 ID |
| `title` | string | 선택 | create: 세션 제목 |
| `system` | string | 선택 | create·reset: 시스템 지시문 |
| `model` | string | 선택 | create: 기본 모델 (llm_models 로 확인) |
| `limit` | integer | 선택 | list: 가져올 개수 |
| `offset` | integer | 선택 | list: 건너뛸 개수 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/llm/sessions/create \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"action":"<action>"}'
```

### `text_summary` — 텍스트 요약 AI

Summarize a long text (up to 100,000 characters) into a concise Korean summary. 입력 텍스트(최대 10만 자)의 핵심 내용을 간결하고 정확하게 요약합니다. 모델·파라미터는 서버가 고정하며 빠른 응답에 최적화되어 있습니다. 요청당 기본 100포인트이며, 사용량 금액(모델별 단가 기준)이 더 크면 그 금액이 차감됩니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `text` | string | 필수 | 요약할 원문 텍스트 (최대 100,000자) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/llm/text_summary \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"text":"<text>"}'
```

### `text_polish` — 텍스트 다듬기 AI

Polish a text (up to 100,000 characters) by fixing grammar, spelling, and awkward phrasing. 입력 텍스트(최대 10만 자)의 문법 오류, 맞춤법·오타, 어색한 표현, 문장 순서를 의미를 유지한 채 자연스럽게 다듬습니다. 모델·파라미터는 서버가 고정하며 빠른 응답에 최적화되어 있습니다. 요청당 기본 100포인트이며, 사용량 금액(모델별 단가 기준)이 더 크면 그 금액이 차감됩니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `text` | string | 필수 | 다듬을 원문 텍스트 (최대 100,000자) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/llm/text_polish \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"text":"<text>"}'
```

### `text_pronunciation` — 한글 표기 정규화

Rewrite Korean text that mixes digits, units, symbols and English into plain Hangul a speech synthesizer reads correctly (e.g. 5마리 → 다섯 마리, 400km → 사백 킬로미터). 숫자·단위·기호·영문이 섞인 한국어 문장을 음성 합성기가 정확히 읽을 수 있는 한글 문장으로 바꿉니다. TTS 원고 전처리에 씁니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `text` | string | 필수 | 바꿀 한국어 문장 |
| `mode` | string | 선택 | 변환 방식 (normalize 만 지원, 기본값) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/llm/text_pronunciation \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"text":"<text>"}'
```

### `doc_schema_extract` — 문서 스키마 값 추출

Extract specified fields from document text as JSON. 문서 텍스트와 추출할 필드 목록을 보내면 각 필드의 값을 JSON으로 뽑아 줍니다. 계약서·신청서·영수증 자동화의 입력 정리에 씁니다. 제출된 문서 텍스트로 필드를 하나 이상 추출하면 과금됩니다. 입력이 비었거나 추출 결과가 없으면 과금되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `text` | string | 필수 | 추출할 문서 텍스트(최대 12000자). |
| `fields` | array | 필수 | 추출할 필드 이름 목록(최대 40개). schema.properties 로 대신할 수 있습니다. |
| `schema` | object | 선택 | JSON 스키마 객체. properties 키를 필드 이름으로 사용합니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/doc_schema_extract \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"text":"<text>","fields":[]}'
```

### `contract_clause_extract` — 계약 핵심 조항 추출

Extract key contract clauses with quotes and summaries from contract text. 계약서 텍스트에서 해지·손해배상·지급·기한 등 핵심 조항을 원문 구절과 요약으로 정리합니다. 계약 검토 전 쟁점 파악에 씁니다. 계약 조항을 하나 이상 추출하면 과금됩니다. 입력이 비었거나 조항을 찾지 못하면 과금되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `text` | string | 필수 | 검토할 계약서 텍스트(최대 12000자). |
| `clause_types` | array | 선택 | 우선 추출할 조항 유형 목록(해지·손해배상·지급·기한 등). |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/contract_clause_extract \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"text":"<text>"}'
```

나머지 도구의 입력은 `tools/list` 와 연동 가이드를 참고하세요.

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
