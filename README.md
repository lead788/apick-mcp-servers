# APICK MCP Servers — one server per feature

**APICK** (https://apick.app) is a Korean data and AI API platform. This repository publishes **45 focused MCP servers**, one per feature, so an agent connects only to what it needs. Each feature also ships as an Agent Skill (`SKILL.md`) and a Claude Code plugin.

에이픽(APICK)의 265개 도구를 **기능별 45개 MCP 서버**로 나눠 공개합니다. 사업자조회·신분증 진위확인·OCR·택배조회·등기·부동산·차량·세무·TTS·영상 생성까지, 필요한 기능 하나만 연결하세요.

- 원격 서버: `https://apick.app/mcp/<feature>` (Streamable HTTP, `Authorization: Bearer <APICK key>`)
- 공식 MCP Registry 이름: `app.apick/<feature>`
- 모든 도구가 필요하면 통합 서버 `https://apick.app/mcp/all` ([apick-mcp](https://github.com/lead788/apick-mcp))
- 인증키: https://apick.app 가입 시 1,000포인트 무료 · `tools/list` 는 키 없이 동작
- 연동 가이드: https://apick.app/dev_guide/mcp

## Install as skills / 스킬로 설치

```bash
npx skills add lead788/apick-mcp-servers            # 전체 스킬
npx skills add lead788/apick-mcp-servers --skill apick-business-lookup
```

## Install as Claude Code plugins / 플러그인으로 설치

```
/plugin marketplace add lead788/apick-mcp-servers
/plugin install apick-business-lookup@apick
```

## Features / 기능 목록

| 기능 | Registry 이름 | 도구 수 | 설명 |
| --- | --- | --- | --- |
| [Business Lookup](features/business-lookup/README.md) | `app.apick/business-lookup` | 6 | 사업자등록번호로 사업자 상태·상세를 조회하고, 벤처·통신판매 신고, 세금 증빙 진위, 입찰 제재 업체를 확인합니다. |
| [Corporate Disclosure](features/corporate-disclosure/README.md) | `app.apick/corporate-disclosure` | 4 | 상장·외감 법인의 공시 목록, 기업 개요, 재무제표와 기업 재무 요약을 조회합니다. |
| [Public Bidding](features/public-bidding/README.md) | `app.apick/public-bidding` | 2 | 공공 입찰 공고와 낙찰 결과를 검색합니다. |
| [Real Estate Price](features/real-estate-price/README.md) | `app.apick/real-estate-price` | 6 | 아파트·주택 실거래가와 전월세, 공시지가·공시가격 추이, 상가 기준시가, 토지 정보를 조회합니다. |
| [Building Register](features/building-register/README.md) | `app.apick/building-register` | 1 | 주소·지번으로 건축물대장(표제부·층별·전유부 등)을 조회합니다. |
| [Court Auction](features/court-auction/README.md) | `app.apick/court-auction` | 3 | 법원 경매 물건 상세·목록 검색과 신규·변경 물건 피드를 조회합니다. |
| [Property Registry](features/property-registry/README.md) | `app.apick/property-registry` | 5 | 부동산·법인 등기부등본을 검색·열람·발급하고 발급 문서의 진위를 확인합니다. |
| [Real Estate Report](features/real-estate-report/README.md) | `app.apick/real-estate-report` | 3 | 필지 단위 부동산종합보고서를 작업으로 접수하고 상태 확인·PDF 로 받습니다. |
| [Vehicle Data](features/vehicle-data/README.md) | `app.apick/vehicle-data` | 7 | 차종 제원·카탈로그, 호환 부품, 배출가스 등급, 리콜, 자동차세 계산을 조회합니다. |
| [Vehicle History](features/vehicle-history/README.md) | `app.apick/vehicle-history` | 3 | 차량 침수·폐차 이력과 하이패스 미납 내역을 조회합니다. |
| [Customs Code](features/customs-code/README.md) | `app.apick/customs-code` | 2 | 개인통관고유부호 조회를 휴대폰 승인 방식으로 접수하고 결과를 받습니다. |
| [Parcel Tracking](features/parcel-tracking/README.md) | `app.apick/parcel-tracking` | 2 | 택배사 30여 곳의 배송을 조회하고, 택배사를 모를 때 송장번호로 자동 판별합니다. |
| [Contact Validation](features/contact-validation/README.md) | `app.apick/contact-validation` | 4 | 이메일 유효성·위험도(일괄 포함), 전화번호 유효성, 스팸 번호 여부를 검사합니다. |
| [Korea Geo](features/korea-geo/README.md) | `app.apick/korea-geo` | 17 | 주소 검색·좌표 변환·표준화·행정코드·경계·입지 분석을 제공합니다. |
| [Korea Utilities](features/korea-utilities/README.md) | `app.apick/korea-utilities` | 3 | 공휴일·대체공휴일, iOS 앱 정보와 리뷰, 내 에이픽 계정 잔액 확인. |
| [Cash Receipt Deduction](features/cash-receipt-deduction/README.md) | `app.apick/cash-receipt-deduction` | 2 | 현금영수증 소득공제 내역을 휴대폰 승인으로 접수하고 결과를 받습니다. |
| [Income Tax Records](features/income-tax-records/README.md) | `app.apick/income-tax-records` | 8 | 종합소득세 신고 이력, 근로·사업 소득, 고용 정보, 소득 증빙 묶음을 조회합니다. |
| [Tax Certificates](features/tax-certificates/README.md) | `app.apick/tax-certificates` | 6 | 개인·사업자 세무 증빙서류(사업자 증빙 묶음, 세무 서류 묶음)를 발급·조회합니다. |
| [Pension Records](features/pension-records/README.md) | `app.apick/pension-records` | 26 | 국민연금 가입·경력·납부·수령·공제 증명서와 가입 내역을 접수·조회합니다. |
| [Driving Records](features/driving-records/README.md) | `app.apick/driving-records` | 4 | 운전면허 정보와 교통 범칙금·과태료 통합 내역을 접수·조회합니다. |
| [Health Checkup](features/health-checkup/README.md) | `app.apick/health-checkup` | 2 | 건강검진 결과 내역을 휴대폰 승인으로 접수하고 조회합니다. |
| [ID Card Verify](features/id-card-verify/README.md) | `app.apick/id-card-verify` | 10 | 주민등록증·운전면허증·여권·외국인등록증 진위를 정보 입력 또는 신분증 이미지로 확인합니다. |
| [ID Masking](features/id-masking/README.md) | `app.apick/id-masking` | 6 | 신분증 이미지의 주민등록번호 뒷자리와 개인정보를 가려 주고 실명 대조(name_rrn_auth)를 제공합니다. |
| [ID Card OCR](features/id-card-ocr/README.md) | `app.apick/id-card-ocr` | 5 | 주민등록증·운전면허증·여권·외국인등록증 이미지에서 항목을 추출합니다. |
| [Document OCR](features/document-ocr/README.md) | `app.apick/document-ocr` | 3 | 이미지 문자 인식, 사업자 서류 판독, 결제카드 사진 판독(번호 일부 가림). |
| [Bank Account](features/bank-account/README.md) | `app.apick/bank-account` | 3 | 계좌 예금주 실명 조회, 1원 인증, 은행 코드 조회. |
| [Market Rates](features/market-rates/README.md) | `app.apick/market-rates` | 4 | 암호화폐 통합 시세·김치프리미엄, 환율, 국내외 대출·기준 금리. |
| [Domain and IP](features/domain-ip/README.md) | `app.apick/domain-ip` | 6 | 도메인 DNS·WHOIS, IP 위치·평판(Tor·VPN 여부), 역방향 IP·IP 이력. |
| [Web Page Tools](features/web-page-tools/README.md) | `app.apick/web-page-tools` | 5 | 웹페이지를 HTML·Markdown 으로 가져오고, 스크린샷·텍스트 좌표 추출, URL 유사도를 비교합니다. |
| [Google Search](features/google-search/README.md) | `app.apick/google-search` | 7 | 구글 웹·이미지·뉴스·쇼핑·지도 검색, 순위 확인, 이미지 역검색. |
| [YouTube Data](features/youtube-data/README.md) | `app.apick/youtube-data` | 10 | 유튜브 검색·채널·재생목록·해시태그·댓글·자막·영상 정보·썸네일. |
| [Social Profiles](features/social-profiles/README.md) | `app.apick/social-profiles` | 6 | 인스타그램·X(트위터) 공개 프로필·게시물, 링크드인 회사·채용공고. |
| [Ecommerce Products](features/ecommerce-products/README.md) | `app.apick/ecommerce-products` | 2 | 아마존·쿠팡 상품 상세(가격·옵션·평점)를 조회합니다. |
| [Speech to Text](features/speech-to-text/README.md) | `app.apick/speech-to-text` | 1 | 음성 파일을 한국어 텍스트로 변환합니다. |
| [TTS Narration](features/tts-narration/README.md) | `app.apick/tts-narration` | 12 | 한국어 TTS 내레이션 작업(견적·생성·상태·결과·자막), 목소리 목록, 음성 변환. |
| [PDF Convert](features/pdf-convert/README.md) | `app.apick/pdf-convert` | 7 | PDF↔DOCX, PDF→이미지, HTML→PDF, JSON→엑셀, PDF 병합, Base64→이미지 변환. |
| [Watermark](features/watermark/README.md) | `app.apick/watermark` | 4 | PDF·이미지에 워터마크를 넣고 읽고 그립니다. |
| [Korean Forms](features/korean-forms/README.md) | `app.apick/korean-forms` | 6 | 한국 서식(계약서·신청서 등) 목록·항목·미리보기, AI 자동 채우기, 문서 생성. |
| [Document Writer](features/document-writer/README.md) | `app.apick/document-writer` | 26 | 문서 작성·수정·AI 작성·검토·첨부·PDF 다운로드와 단계형 작성 워크플로. |
| [Face Analysis](features/face-analysis/README.md) | `app.apick/face-analysis` | 4 | 얼굴 검출·유사도 비교·블러 처리, 신분증+셀프 영상 본인 확인(eKYC). |
| [Image Analysis](features/image-analysis/README.md) | `app.apick/image-analysis` | 3 | 유해 이미지 판별, 이미지 유사도, 워드클라우드 생성. |
| [Video Tools](features/video-tools/README.md) | `app.apick/video-tools` | 2 | 영상에서 MP3 음성과 대표 썸네일을 추출합니다. |
| [LLM Text](features/llm-text/README.md) | `app.apick/llm-text` | 4 | LLM 대화, 텍스트 요약, 문장 다듬기와 사용 가능한 모델 목록. |
| [Image Generation](features/image-generation/README.md) | `app.apick/image-generation` | 5 | AI 이미지 생성·편집과 대량 이미지 작업. |
| [Video Generation](features/video-generation/README.md) | `app.apick/video-generation` | 8 | AI 영상 생성 작업(접수·상태 조회)을 여러 영상 모델로 제공합니다. |

## Privacy / 개인정보

서버는 에이픽이 운영하며 이 저장소에는 서버 코드가 없습니다. 인증키는 요청 헤더로만 전달됩니다. 개인정보 처리방침: https://apick.app/personal_policy

## License

MIT — see [LICENSE](LICENSE).
