# APICK MCP Servers — one server per feature

**APICK** (https://apick.app) is a Korean data and AI API platform. This repository publishes **347 focused MCP servers** (46 by feature + 54 for top-selling single products), so an agent connects only to what it needs. Each feature also ships as an Agent Skill (`SKILL.md`) and a Claude Code plugin.

에이픽(APICK)의 298개 도구를 **기능별 46개 + 인기 상품별 54개 MCP 서버**로 나눠 공개합니다. 사업자조회·신분증 진위확인·OCR·택배조회·등기·부동산·차량·세무·TTS·영상 생성까지, 필요한 기능 하나만 연결하세요.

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
| [Court Auction](features/court-auction/README.md) | `app.apick/court-auction` | 9 | 법원 경매 물건 상세·목록 검색, 주소 역조회, 예상 낙찰가·통계·시세·권리관계 요약과 신규·변경 피드를 조회합니다. |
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
| [Web Data](features/web-data/README.md) | `app.apick/web-data` | 27 | 한국형 Firecrawl·Jina 대체. 페이지를 Markdown·JSON 으로 정리하고, 사이트맵·여러 URL 일괄 처리·변경 감지·가격 추적을 제공합니다. |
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
| [부동산 등기 열람·발급](features/registry-realestate/README.md) | `app.apick/registry-realestate` | 1 | 검색 결과의 대상을 지정하면 결제와 PDF 확보를 같은 호출에서 끝내고 PDF 를 돌려줍니다. 주소(query)로 접수하면 입력 주소와 정확히 맞는 등기부 중 맨 위 대상을 발급하므로(같은 주소에 건물이 여러 개여도 맨 위), 특정 건물·호실은 pin(부동산고유번호) 접수를 권장합니다. 최대 180초까지 걸릴 수 있습니다. 열람(view) 1300P,... |
| [오디오 텍스트 변환(STT)](features/stt/README.md) | `app.apick/stt` | 1 | 음성 파일을 텍스트로 변환합니다. MP3, WAV, WMV 파일을 지원하며, 변환된 텍스트를 JSON으로 반환합니다. |
| [계좌 예금주 실명 조회](features/account-realname/README.md) | `app.apick/account-realname` | 1 | 대한민국 은행 계좌의 예금주명을 조회합니다. 송금 전 예금주 확인 등에 사용합니다. bank_code 또는 bank_name 중 하나는 입력해야 합니다. |
| [구글 렌즈 검색(이미지로 검색)](features/google-lens-search/README.md) | `app.apick/google-lens-search` | 1 | 이미지 파일을 업로드해 해당 이미지와 관련된 웹 페이지(링크·이미지·텍스트)와 라벨을 조회합니다. 이미지 형식 파일만 허용됩니다. |
| [사업자 정보 조회](features/biz-detail/README.md) | `app.apick/biz-detail` | 1 | 사업자등록번호로 해당 사업자의 일반 현황 정보(대표자, 주소, 직원수, 설립일, 업종, 업태, 종목, 연락처, 사업자상태, 과세유형 등)를 조회합니다. 법인은 financial_info=Y 로 기업재무정보(요약재무제표·재무상태표·손익계산서)를 추가 요금 없이 함께 받을 수 있습니다. |
| [1원 인증](features/transfer-1won/README.md) | `app.apick/transfer-1won` | 1 | 대한민국 은행 계좌로 1원을 입금해 적요에 표시되는 인증코드를 반환합니다. 계좌 실소유 확인(1원 인증) 절차에 사용합니다. bank_code 또는 bank_name 중 하나는 입력해야 합니다. 입금통장메모는 자동 생성되며 응답의 입금통장메모 값으로 인증합니다. 응답을 받지 못해 다시 호출할 때는 같은 idempotency_key 를 넣으면 1원을 다... |
| [TTS 예상 요금](features/tts-jobs/README.md) | `app.apick/tts-jobs` | 6 | TTS 예상 요금 |
| [성명/주민등록번호 실명확인](features/name-rrn-auth/README.md) | `app.apick/name-rrn-auth` | 1 | 성명과 주민등록번호의 일치 여부(실명 존재 여부)를 확인합니다. name, rrn1(앞 6자리), rrn2(뒤 7자리)를 모두 입력해야 합니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오. |
| [차종별 차량정보 조회](features/vehicle-model-info/README.md) | `app.apick/vehicle-model-info` | 1 | 브랜드·차명·연식·등급으로 해당 차종(승용차와 오토바이·스쿠터 같은 이륜차)의 제원(배기량·연비·치수·타이어·소모품 규격 등), 사양, 등급 후보를 조회합니다. 차명 없이 부르면 브랜드·차종 목록을 돌려줍니다. 차명·등급 표기가 달라도 가장 비슷한 차종을 찾아 주며, 확신이 높으면 그 차종의 제원과 함께 추천(추천.자동선택, 추천.대안)을 알려주고 확... |
| [운전면허증 개인정보 마스킹](features/identity-document-driver-license/README.md) | `app.apick/identity-document-driver-license` | 1 | 운전면허증(주민등록번호 표기형) 이미지에서 지정 정보를 추출하고 주민등록번호 뒷자리 6자리를 마스킹한 이미지를 함께 반환합니다. PNG 또는 JPEG 이미지 파일 하나만 전달하면 되며, 마스킹된 이미지는 JSON 응답의 masked_image 필드에 base64로 포함됩니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오. |
| [법인 등기 열람·발급](features/registry-corporate/README.md) | `app.apick/registry-corporate` | 1 | 법인등록번호로 열람·발급을 끝내고 PDF 를 돌려줍니다. 최대 180초까지 걸릴 수 있습니다. 열람(view) 1300P, 발급(issue) 1700P(PDF 전송 포함). 발급이 실패하면 같은 job_id 로 결과 조회(POST /rest/registry_jobs/:job_id/download)를 호출할 때 접수 때 차감한 금액을 환급합니다. 결과 ... |
| [부동산 등기 검색](features/registry-realestate-search/README.md) | `app.apick/registry-realestate-search` | 1 | 주소 또는 부동산고유번호로 등기부등본 열람·발급 대상을 찾습니다. 특정 대상을 발급하려면 결과 targets의 pin(부동산고유번호)을 registry_realestate_jobs_create에 전달하세요. 결과가 없어도 검색이 정상으로 끝나면 40P가 차감되고, 실패하면 0P입니다. |
| [주민등록증 개인정보 마스킹](features/identity-document-id-card/README.md) | `app.apick/identity-document-id-card` | 1 | 주민등록증 이미지에서 지정 정보를 추출하고 주민등록번호 뒷자리 6자리를 마스킹한 이미지를 함께 반환합니다. PNG 또는 JPEG 이미지 파일 하나만 전달하면 되며, 마스킹된 이미지는 JSON 응답의 masked_image 필드에 base64로 포함됩니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오. |
| [구글 이미지 검색(키워드로 검색)](features/google-image-search/README.md) | `app.apick/google-image-search` | 1 | 특정 키워드의 구글 이미지 검색 결과(이미지 URL·게시 페이지 링크·제목)를 조회합니다. page 로 결과 페이지를 넘겨 가며 조회할 수 있습니다. |
| [외국인등록증 개인정보 마스킹](features/identity-document-residence-card/README.md) | `app.apick/identity-document-residence-card` | 1 | 외국인등록증·영주증·외국국적동포 국내거소신고증 이미지에서 지정 정보를 추출하고 등록번호 또는 거소신고번호 뒷자리 6자리를 마스킹한 이미지를 함께 반환합니다. 한 번에 신분증 한 장이 포함된 PNG 또는 JPEG 이미지만 전달해야 하며, 마스킹된 이미지는 JSON 응답의 masked_image 필드에 base64로 포함됩니다. 정보주체의 동의 등 적법한... |
| [이미지 텍스트 추출(OCR)](features/ocr-api/README.md) | `app.apick/ocr-api` | 1 | 이미지 파일에서 텍스트를 추출해 전체 텍스트(full_text)를 반환합니다. 문서 사진, 스캔 이미지, 캡처 화면 등 범용 이미지에 사용합니다. doc_type 을 주면 명함·신분증·등기부등본·영수증·세금계산서·통장·자동차등록증 등 문서 종류를 자동으로 골라 항목별로 뽑아 주고, 주민등록번호·계좌번호·카드번호는 기본으로 가립니다. 주민등록등본·가족관... |
| [벤처기업 정보조회](features/venture-biz-info/README.md) | `app.apick/venture-biz-info` | 1 | 벤처기업을 대상으로 사업자 정보, 대차대조표, 손익계산서, 투자정보, 벤처기업확인정보를 조회합니다. |
| [구글 키워드 검색](features/google-search-api/README.md) | `app.apick/google-search-api` | 1 | 특정 키워드의 구글 검색 결과(링크·제목·요약)를 조회합니다. page 로 결과 페이지를 넘겨 가며 조회할 수 있습니다. |
| [[Text] 운전면허증 진위 확인](features/identi-card2/README.md) | `app.apick/identi-card2` | 1 | 운전면허번호와 인적사항을 조회합니다. birth_y, birth_m, birth_d, name과 licen_no0~licen_no3은 필수입니다. ghost_num(식별번호)은 생략·빈값·임의 문자열 모두 허용하며 전달값을 판정에 사용하지 않습니다. rrn1, rrn2도 선택 입력입니다. 암호일련번호 자체나 실물 면허증의 위·변조 여부는 검증하지 않습... |
| [전화번호 유효성 검사](features/check-phone-valid/README.md) | `app.apick/check-phone-valid` | 1 | 전화번호 형식 검사와 통신사·회선유형 확인을 함께 제공합니다. |
| [[Image/PDF] 운전면허증 진위 확인](features/identi-card-image2/README.md) | `app.apick/identi-card-image2` | 1 | 운전면허증 이미지 또는 PDF 파일을 업로드하면 기재 정보를 자동 인식해 진위 여부를 확인합니다. 텍스트 입력 없이 파일 하나만 전달하면 됩니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오. |
| [유튜브 영상 정보 조회](features/youtube-metadata/README.md) | `app.apick/youtube-metadata` | 1 | 유튜브 공개 영상의 제목·채널·길이·조회수·좋아요·업로드일·설명·태그·챕터·썸네일 목록을 조회합니다. |
| [유튜브 자막 다운로드](features/youtube-subtitle/README.md) | `app.apick/youtube-subtitle` | 1 | 유튜브 공개 영상의 자막을 언어별로 VTT·SRT·텍스트 파일로 내려받습니다. 제공 언어는 youtube_subtitle_list로 확인합니다. |
| [선정적인 컨텐츠(NSFW) 탐지](features/nsfw-detection/README.md) | `app.apick/nsfw-detection` | 1 | 이미지가 NSFW(폭력적·선정적) 콘텐츠인지 탐지해 nsfw_score 를 반환합니다. detail=1 입력 시 세부 판정 결과를 함께 반환합니다. |
| [WHOIS 조회](features/whois/README.md) | `app.apick/whois` | 1 | 특정 도메인 또는 IP의 WHOIS(등록·소유) 정보를 조회합니다. .kr/.한국 도메인, 국내 IP, AS번호(예: AS9318)도 조회할 수 있습니다. |
| [IP 변경 이력 조회](features/ip-history/README.md) | `app.apick/ip-history` | 1 | 도메인에 대한 IP 주소 변경 이력 정보를 조회합니다. 최상위 도메인 기준으로 조회되며 하위 도메인은 추적되지 않습니다. |
| [[Image/PDF] 주민등록증 진위 확인](features/identi-card-image1/README.md) | `app.apick/identi-card-image1` | 1 | 주민등록증 이미지 또는 PDF 파일을 업로드하면 기재 정보를 자동 인식해 진위 여부를 확인합니다. 텍스트 입력 없이 파일 하나만 전달하면 됩니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오. |
| [[Text] 주민등록증 진위 확인](features/identi-card1/README.md) | `app.apick/identi-card1` | 1 | 주민등록증의 기재 정보를 입력해 진위 여부를 확인합니다. name, rrn1, rrn2, date 네 항목을 모두 입력해야 하며, date는 숫자만 허용됩니다(예: 20230101). 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오. |
| [[Text] 외국인등록증 진위 확인](features/identi-card5/README.md) | `app.apick/identi-card5` | 1 | 외국인등록증의 기재 정보를 입력해 진위 여부를 확인합니다. rrn(외국인등록번호 13자리)과 made_date(발급일자 10자리, 예: 2020-01-01)는 필수이며, card_sn(뒷면 일련번호)은 입력 시 11자리여야 하고 2011-01-01 이후 발급된 등록증은 필수입니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오. |
| [유튜브 자막 목록 조회](features/youtube-subtitle-list/README.md) | `app.apick/youtube-subtitle-list` | 1 | 유튜브 공개 영상에서 제공하는 수동 자막과 자동 생성 자막의 언어 목록을 조회합니다. |
| [[Text] 주민등록등본 진위 확인](features/identi-card4/README.md) | `app.apick/identi-card4` | 1 | 주민등록등본·초본의 문서확인번호로 진위 여부를 확인합니다. 문서확인번호를 네 구획으로 나눈 doc_num1~doc_num4(마지막 구획은 4~5자리)와 발급 종류 type(1: 온라인 발급, 2: 기타 발급)을 보냅니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오. |
| [[Text] 여권 진위 확인](features/identi-card3/README.md) | `app.apick/identi-card3` | 1 | 여권의 기재 정보를 입력해 진위 여부를 확인합니다. name, pass_num, made_date, exp_date, birth_date 다섯 항목을 모두 입력해야 하며, 일자 세 항목은 숫자만 허용됩니다(예: 20230101). 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오. |
| [URL을 Markdown·JSON으로 변환](features/url-to-markdown/README.md) | `app.apick/url-to-markdown` | 1 | 임의의 웹페이지에서 메뉴·광고·각주를 걷어 낸 본문을 Markdown 또는 JSON 으로 정리합니다. 문서 정리·RAG 입력 만들기에 사용합니다. |
| [스팸/광고/범죄 전화번호 조회](features/check-spam-number/README.md) | `app.apick/check-spam-number` | 1 | 스팸/광고/범죄에 사용된 전화번호인지 조회합니다. 수신 전화 필터링, 이상 거래 탐지 등에 사용합니다. |
| [도메인/IP 위치 조회](features/location/README.md) | `app.apick/location` | 1 | 도메인 또는 IP의 위치(지리 정보)를 조회합니다. 도메인을 입력하면 해당 도메인의 IP를 찾아 위치를 반환합니다. |
| [유튜브 채널 조회](features/youtube-channel/README.md) | `app.apick/youtube-channel` | 1 | 유튜브 채널의 이름·핸들·구독자 수·소개와 영상·쇼츠·라이브·재생목록 탭의 목록을 조회합니다. |
| [운전면허증 텍스트 추출(OCR)](features/ocr-identi2/README.md) | `app.apick/ocr-identi2` | 1 | 운전면허증 사진에서 이름, 면허번호, 생년월일 등 주요 정보를 추출해 구조화된 결과와 원문 텍스트(raw_text)를 반환합니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오. |
| [개인통관고유부호 인증 요청](features/pccc/README.md) | `app.apick/pccc` | 2 | 이름, 생년월일, 휴대전화번호와 간편인증 방식을 입력하면 해당 휴대폰으로 인증 요청이 발송되고, 응답을 기다리지 않고 tx_id 를 즉시 반환합니다. 인증 요청이 실제 발송된 접수 시점에 과금되며, 이미 대기 중인 요청을 다시 보내면 재발송 없이 기존 tx_id 를 반환하고 과금되지 않습니다. 사용자가 휴대폰에서 승인한 뒤 get_pccc 에 tx_i... |
| [부동산종합보고서 접수](features/kras-report/README.md) | `app.apick/kras-report` | 3 | 부동산종합보고서) request for a land/building lot by legal district code (bjd_code) and lot number. 법정동코드와 지번으로 토지·건물의 대장 정보를 모은 PDF 보고서 접수를 하고 100P를 예약합니다. 처리(보통 1분 이내) 뒤 kras_report_jobs_status 로 JSON 결과... |
| [법인 등기 검색](features/registry-corporate-search/README.md) | `app.apick/registry-corporate-search` | 1 | 법인등록번호 또는 사업자등록번호로 법인 등기 대상을 찾습니다. 개인사업자·미등록이면 결과가 없으며, 검색이 정상으로 끝났으면 결과가 없어도 40P가 차감됩니다. |
| [법원 경매 목록 검색](features/court-auction-search/README.md) | `app.apick/court-auction-search` | 1 | 법원·용도·지역·매각기일·최저매각가격 조건으로 전국 입찰 예정 경매 물건 목록을 찾습니다. 조건은 모두 선택이며 한 번에 최대 100건(page_size), 매각기일 순입니다. 조건에 맞는 물건이 없으면 total 0 으로 응답하며 정상 조회로 과금됩니다. 사건 상세는 court_auction 으로 사건번호와 법원(courtCode)을 보내 받습니다. |
| [법원 경매 주소 역조회](features/court-auction-address/README.md) | `app.apick/court-auction-address` | 1 | 주소(도로명·지번)로 전국 법원 경매 물건을 찾습니다. 사건번호를 몰라도 사건·물건·매각기일·감정가·최저가를 확인하며, 정확 일치가 없으면 일부가 겹치는 후보를 점수순으로 돌려줍니다. |
| [법원 경매 예상 낙찰가](features/court-auction-estimate/README.md) | `app.apick/court-auction-estimate` | 1 | 감정가·최저가·유찰 횟수가 같은 용도·지역의 과거 매각 표본으로 예상 낙찰가 범위와 낙찰 확률을 계산합니다. 표본이 10건 미만이면 값을 만들지 않고 무과금 오류로 응답합니다. |
| [법원 경매 지역·용도 통계](features/court-auction-stats/README.md) | `app.apick/court-auction-stats` | 1 | 기간·지역·용도별 매각·유찰 건수, 낙찰률, 낙찰가율, 평균 유찰 횟수를 집계합니다. 매각·유찰 결과가 있는 물건만 표본으로 씁니다. |
| [법원 경매 시세 비교](features/court-auction-market/README.md) | `app.apick/court-auction-market` | 1 | 같은 시군구·유형의 최근 실거래 중위 금액과 감정가·최저가를 비교합니다. 경매 색인에 면적이 없어 총 거래금액 기준이며 면적 보정은 하지 않습니다. |
| [법원 경매 권리관계 요약](features/court-auction-rights/README.md) | `app.apick/court-auction-rights` | 1 | 배당요구·이해관계인·관련사건·기일을 실시간으로 읽어 공유자·지분, 배당요구, 3회 이상 유찰, 임박한 매각기일을 위험 신호로 요약합니다. 이름·상세주소는 돌려주지 않습니다. |
| [법원 경매 종합 보고서](features/court-auction-report/README.md) | `app.apick/court-auction-report` | 1 | 한 물건의 예상 낙찰가·지역 통계·시세 비교·권리관계 요약을 한 번의 호출로 묶습니다. 느린 항목이 제한 시간을 넘기면 partial=true 와 source_status 로 실패 사유를 알려 줍니다. |
| [상가·오피스텔 기준시가](features/std-price-commercial/README.md) | `app.apick/std-price-commercial` | 1 | 주소(지번·도로명) 또는 법정동코드+번지로 기준시가(㎡당 고시가격)·전용면적·호별 기준시가·고시일자를 조회합니다. unit_no(호실 번호)를 함께 보내면 해당 호실만, 없으면 최대 50건 목록을 돌려주며, 고시되지 않은 지역은 count 0으로 응답합니다. |
| [eKYC 본인확인](features/kyc-verify/README.md) | `app.apick/kyc-verify` | 1 | 신분증 사진과 좌우로 고개를 돌린 짧은 촬영 영상(또는 사진)으로 신분증 위조·화면 캡처, 실제 사람의 움직임, 신분증 얼굴과의 일치를 한 번에 판정합니다. 촬영 세션(/rest/kyc_session) 서명이 필요합니다. |
| [유튜브 썸네일 다운로드](features/youtube-thumbnail/README.md) | `app.apick/youtube-thumbnail` | 1 | 유튜브 공개 영상의 가장 큰 썸네일 이미지를 JPG 파일로 내려받습니다. |
| [유튜브 검색](features/youtube-search/README.md) | `app.apick/youtube-search` | 1 | 키워드로 유튜브 영상·쇼츠·채널·재생목록을 검색합니다. |
| [차량 적용부품 조회](features/vehicle-parts/README.md) | `app.apick/vehicle-parts` | 1 | 제조사·차명·연식(선택)으로 그 차량에 적용되는 부품 목록을 조회합니다. 부품 분류(휠·전조등·후미등·브레이크·필터·엔진·구동·현가·조향·차체·외장)로 좁힐 수 있고, 응답에 품번·부품명·제조사와 기준 시점 참고가(최소·최대·판매처 수)가 담깁니다. 품번을 vehicle_part 에 넣으면 같은 부품의 적용 차량을 확인할 수 있습니다. 결과가 0건이면... |
| [부품 품번 조회](features/vehicle-part/README.md) | `app.apick/vehicle-part` | 1 | 품번으로 부품정보(분류·부품명·제조사·참고가·판매처)와 그 부품이 맞는 적용 차량 목록(최대 200건)을 조회합니다. 하이픈·공백 표기는 자동으로 정리하고, 정확히 같은 품번이 없으면 비슷한 품번 후보를 안내합니다. 찾지 못하면 과금되지 않습니다. |
| [전자세금계산서 발급사실 확인](features/tax-invoice-third-party-check/README.md) | `app.apick/tax-invoice-third-party-check` | 1 | 제3자 발급사실 조회). 공급자 사업자등록번호·공급받는자 등록번호·승인번호·작성일자·공급가액으로 전자세금계산서·전자계산서 발급 사실을 확인합니다. 확인 결과는 verified(true 발급 사실 확인, false 발급 이력 없음)로 응답하며 원문은 돌려주지 않습니다. |
| [은행코드 조회](features/bank-code/README.md) | `app.apick/bank-code` | 1 | 대한민국 은행 코드·은행명 전체 목록을 반환합니다. transfer_1won, account_realname Tool의 bank_code 입력값을 찾을 때 사용합니다. 무료입니다. |
| [암호화폐 통합 시세·김치프리미엄](features/crypto-market/README.md) | `app.apick/crypto-market` | 1 | 국내외 주요 거래소의 실시간 시세를 모아 원화 환산 기준가와 한국 시장 프리미엄을 함께 계산합니다. 일부 거래소가 응답하지 않으면 partial=true 로 나머지 시세만 돌려줍니다. |
| [환율 조회(월평균·연평균·일별)](features/exchange-rate/README.md) | `app.apick/exchange-rate` | 1 | 원화 기준 주요 통화의 월평균·연평균 환율(month)과 일별 매매기준율(date)을 조회합니다. month 를 생략하면 지난달, date 를 생략하면 오늘이며 둘은 함께 보낼 수 없습니다. 일별은 영업일 기준이고 비영업일이면 직전 영업일 고시를 돌려주며 as_of_date 로 실제 고시일을 알립니다. JPY·IDR·VND 는 100단위(unit=100) 값입니다. |
| [대출금리 조회](features/loan-interest-rate/README.md) | `app.apick/loan-interest-rate` | 1 | 대출기간별 고정기준금리와 유통수익률을 일자별로 조회합니다. date(YYYYMMDD)를 생략하면 오늘이고, 영업일 기준이며 비영업일이면 직전 영업일 고시를 돌려주고 as_of_date 로 실제 고시일을 알립니다. 응답은 date·as_of_date·count·rates(term·rate) 입니다. |
| [국제금리 조회](features/intl-interest-rate/README.md) | `app.apick/intl-interest-rate` | 1 | Daily international interest rates (overnight RFRs such as SOFR and ESTR, term rates and CIRR) by currency and term. SOFR·ESTR·TONA 등 국제금리와 통화별 중장기 고시 금리를 일자별로 조회합니다. date(YYYYMMDD)를 생략하면 오늘이고, 영업일 기준이며 비영업일이면 직전 영업일 고시를 돌려주고 as_of_date 로 실제 고시일을 알립니다. 응답은 date·as_of_date·count·rates(currency·term·rate) 입니다. |
| [[Image/PDF] 여권 진위 확인](features/identi-card-image3/README.md) | `app.apick/identi-card-image3` | 1 | 여권 인적사항면 이미지 또는 PDF 파일을 업로드하면 기재 정보를 자동 인식해 진위 여부를 확인합니다. 텍스트 입력 없이 파일 하나만 전달하면 됩니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오. |
| [[Image/PDF] 주민등록등본 진위 확인](features/identi-card-image4/README.md) | `app.apick/identi-card-image4` | 1 | 주민등록등본 이미지 또는 PDF 파일을 업로드하면 문서확인번호 등 기재 정보를 자동 인식해 진위 여부를 확인합니다. 텍스트 입력 없이 파일 하나만 전달하면 됩니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오. |
| [[Image/PDF] 외국인등록증 진위 확인](features/identi-card-image5/README.md) | `app.apick/identi-card-image5` | 1 | 외국인등록증 이미지 또는 PDF 파일을 업로드하면 기재 정보를 자동 인식해 진위 여부를 확인합니다. card_sn(뒷면 일련번호 11자리)은 선택 입력이며, 2011-01-01 이후 발급된 등록증은 필수입니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오. |
| [개인정보 마스킹(주민등록번호)](features/hide-rrn/README.md) | `app.apick/hide-rrn` | 1 | 이미지에서 주민등록번호를 인식해 지정한 방식으로 가린 이미지를 반환합니다. 이미지 파일과 type(1: 주민등록번호 전체 가림, 2: 뒷자리 전체 가림, 3: 뒷자리 첫 숫자 제외 가림, 4: 주민등록번호와 주소 가림)을 모두 입력해야 합니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오. |
| [여권 개인정보 마스킹](features/identity-document-passport/README.md) | `app.apick/identity-document-passport` | 1 | 여권 인적사항면 이미지에서 지정 정보를 추출하고 여권번호 및 MRZ 영역을 마스킹한 이미지를 함께 반환합니다. MRZ 2줄이 포함되도록 촬영한 PNG 또는 JPEG 이미지 파일 하나만 전달하면 되며, 마스킹된 이미지는 JSON 응답의 masked_image 필드에 base64로 포함됩니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오. |
| [사업자 서류 판독(OCR)](features/business-doc-ocr/README.md) | `app.apick/business-doc-ocr` | 1 | 사업자등록증·통신판매업 신고증·법인 등기사항증명서·인감증명서 사진에서 등록번호·상호·대표자·주소·발급일·임원을 항목별로 읽고, 등록번호 검증과 현재 사업자 상태 확인(check_status)을 함께 돌려줍니다. include_sensitive=1 이면 인감·납세증명서의 주민등록번호 원문도 돌려줍니다. 주민등록번호는 뒤 6자리를 가립니다. |
| [결제카드 판독(OCR)](features/payment-card-ocr/README.md) | `app.apick/payment-card-ocr` | 1 | 신용·체크카드 사진에서 카드번호(첫 6자리·끝 4자리만 표시)·유효기간·소유자명을 읽습니다. 카드번호 원문은 응답하거나 저장하지 않습니다. 글자를 읽지 못했거나 카드번호를 찾지 못하면 차감하지 않습니다. |
| [주민등록증 텍스트 추출(OCR)](features/ocr-identi1/README.md) | `app.apick/ocr-identi1` | 1 | 주민등록증 사진에서 이름, 주민등록번호, 주소, 발급일자 등 주요 정보를 추출해 구조화된 결과와 원문 텍스트(raw_text)를 반환합니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오. |
| [여권 텍스트 추출(OCR)](features/ocr-identi3/README.md) | `app.apick/ocr-identi3` | 1 | 여권 사진에서 이름, 여권번호, 발급일자, 만료일자, 생년월일 등 주요 정보를 추출해 구조화된 결과와 원문 텍스트(raw_text)를 반환합니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오. |
| [주민등록등본 텍스트 추출(OCR)](features/ocr-identi4/README.md) | `app.apick/ocr-identi4` | 1 | 주민등록등본 사진에서 주요 정보를 추출해 구조화된 결과와 원문 텍스트(raw_text)를 반환합니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오. |
| [외국인등록증 텍스트 추출(OCR)](features/ocr-identi5/README.md) | `app.apick/ocr-identi5` | 1 | 외국인등록증 사진에서 이름, 외국인등록번호, 발급일자 등 주요 정보를 추출해 구조화된 결과와 원문 텍스트(raw_text)를 반환합니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오. |
| [통신판매업 신고 조회](features/ecommerce-registration/README.md) | `app.apick/ecommerce-registration` | 1 | 사업자등록번호로 통신판매업 신고 이력 전부(신고번호·상호·대표자·운영상태·신고일자·신고기관·소재지)를 조회합니다. 정상영업 신고가 앞에 오며, 이력이 없으면 count 0 이고 이때도 정상 조회로 과금됩니다. |
| [부동산 실거래가 조회](features/land-rt-price/README.md) | `app.apick/land-rt-price` | 1 | 시/도·시/군/구, 부동산 유형, 년도를 지정해 부동산 실거래 이력을 조회합니다. addr1 값이 잘못되면 응답의 options 필드로 선택 가능한 지역 목록을 안내합니다. |
| [개인통관고유부호 인증 요청](features/req-pccc/README.md) | `app.apick/req-pccc` | 1 | 이름, 생년월일, 휴대전화번호와 간편인증 방식을 입력하면 해당 휴대폰으로 인증 요청이 발송되고, 응답을 기다리지 않고 tx_id 를 즉시 반환합니다. 인증 요청이 실제 발송된 접수 시점에 과금되며, 이미 대기 중인 요청을 다시 보내면 재발송 없이 기존 tx_id 를 반환하고 과금되지 않습니다. 사용자가 휴대폰에서 승인한 뒤 get_pccc 에 tx_id 를 넣어 결과를 확인하세요. |
| [개인통관고유부호 조회](features/get-pccc/README.md) | `app.apick/get-pccc` | 1 | Retrieve a Korean Personal Customs Clearance Code (PCCC) by transaction ID. req_pccc 로 받은 tx_id 를 입력하면 처리 상태를 확인합니다. 아직 승인 전이면 status 는 pending, message 는 "인증 대기중입니다." 이며 과금되지 않습니다. 승인이 끝나면 개인통관고유부호·주소와 함께 조회 완료 시각 checked_at 을 반환하며 이때 과금됩니다. 조회는 정상 처리됐지만 발급된 부호가 없으면 message 는 "조회된 개인통관고유부호가 없습니다." 이고 과금되지 않습니다. 결과는 24시간 동안 재조회할 수 있고 재조회할 때마다 과금됩니다. |
| [차량 침수차 여부 조회](features/get-car-flooding/README.md) | `app.apick/get-car-flooding` | 1 | 차대번호(VIN) 또는 차량번호로 자동차의 침수 이력 여부를 조회합니다. 중고차 구매 전 확인 등에 사용합니다. |
| [차량 폐차사고처리 여부 조회](features/get-car-scrap/README.md) | `app.apick/get-car-scrap` | 1 | 차대번호(VIN) 또는 차량번호로 폐차사고처리 여부를 조회합니다. 중고차 구매 전 확인 등에 사용합니다. |
| [차량목록 조회](features/vehicle-catalog/README.md) | `app.apick/vehicle-catalog` | 1 | 차량을 제조사·차명·연식·등급 목록으로 조회합니다. 타이어 규격이 있으면 전륜·후륜 타이어와 휠 크기를 함께 돌려줍니다. 모든 조건을 비우면 전체 차량 목록을, maker만 넣으면 그 브랜드의 모든 차량을 돌려줍니다. 한 번에 최대 10,000건이며 다음오프셋으로 이어 조회합니다. 무료 상품이라 포인트가 차감되지 않습니다. |
| [배출가스 인증정보 조회](features/vehicle-emission/README.md) | `app.apick/vehicle-emission` | 1 | 배출가스인증번호로 인증일·차명·제조사·제작국가·연료·배출가스차종·배기량·엔진출력·변속기·공차중량·총중량과 인증 이력을 조회합니다. 입력은 차량번호가 아니라 배출가스인증번호이며, 배출가스 등급은 제공하지 않습니다. |
| [자동차 리콜 대상 조회](features/vehicle-recall/README.md) | `app.apick/vehicle-recall` | 1 | 차량번호 또는 차대번호(VIN) 중 하나로 리콜·무상점검수리 대상 여부와 건수, 리콜별 내용·시정 기간을 조회합니다. 리콜 대상이 아니어도(recall_target=false) 정상 조회로 과금됩니다. car_no 와 vin 은 둘 중 하나만 보냅니다. |
| [하이패스 미납 여부 조회](features/hipass-unpaid/README.md) | `app.apick/hipass-unpaid` | 1 | 차량번호로 고속도로 통행료 미납 대상 여부와 미납 건수를 조회합니다. 미납이 없어도(unpaid_target=false) 정상 조회로 과금됩니다. 미납 금액·통행 내역은 제공하지 않습니다. |
| [자동차세 계산](features/vehicle-tax-calc/README.md) | `app.apick/vehicle-tax-calc` | 1 | 승용·승합·화물·특수·3륜 이하의 연간 자동차세와 지방교육세를 계산합니다. 전기·수소 승용은 배기량 없이 정액(비영업 10만원), 영업용은 차령 경감·지방교육세가 없습니다. 연납 공제·감면은 계산하지 않습니다. |
| [택배 배송조회](features/tool-parcel-tracking/README.md) | `app.apick/tool-parcel-tracking` | 1 | 택배사 코드와 운송장번호를 지정해 실시간 배송현황을 조회합니다. carrier 코드 예: cj(CJ대한통운), hanjin(한진택배), lotte(롯데택배), logen(로젠택배), epost-domestic(우체국택배) 등 — 전체 목록은 /rest/parcel_tracking_carriers(무료)에서 확인할 수 있고, 택배사를 모르면 parcel_tracking_auto Tool로 자동판별 조회하세요. |
| [택배 배송조회(자동)](features/parcel-tracking-auto/README.md) | `app.apick/parcel-tracking-auto` | 1 | 택배사 지정 없이 운송장번호만으로 택배사를 자동 판별해 실시간 배송현황을 조회합니다. 택배사를 이미 아는 경우에는 parcel_tracking Tool이 더 정확합니다. |
| [이메일 유효성 검사](features/check-email-valid/README.md) | `app.apick/check-email-valid` | 1 | 이메일 형식, MX 수신 가능 여부, 무료·일회용 메일 여부를 검사합니다. |
| [이메일 위험도 일괄 검사](features/email-risk-batch/README.md) | `app.apick/email-risk-batch` | 1 | 이메일 주소 목록을 한 번에 100건까지 받아 형식·일회용 메일·무료 메일·공용 주소 여부와 위험 등급(high·medium·low)을 돌려줍니다. 도메인 목록으로 판정하며 메일 서버 조회는 하지 않습니다. |
| [공휴일 조회](features/holiday-info/README.md) | `app.apick/holiday-info` | 1 | 해당 년월의 대한민국 공휴일 정보를 조회합니다. 영업일 계산, 일정 관리 등에 사용합니다. |
| [도로명주소 조회](features/search-juso/README.md) | `app.apick/search-juso` | 1 | 지번 또는 도로명 키워드로 도로명 주소를 검색합니다. 페이지당 10건씩 반환되며 total_count 필드로 전체 검색결과 개수를 확인할 수 있습니다. |
| [계정 정보 조회](features/info/README.md) | `app.apick/info` | 1 | 현재 인증 키에 연결된 APICK 계정의 잔여 포인트와 계정 상태 정보를 조회합니다. 무료입니다. |
| [입찰 기회 분석](features/bid-notice/README.md) | `app.apick/bid-notice` | 1 | 공공기관 입찰공고를 모아 예산구간·발주기관·업종 분포, 마감 임박 공고, 규모 상위 공고를 분석합니다. 응답은 summary·distribution·deadlines·largest·insights 이며 공고 원문 목록은 제공하지 않습니다. bizType 을 생략하면 용역 공고를 분석합니다. |
| [낙찰 경쟁 분석](features/bid-award/README.md) | `app.apick/bid-award` | 1 | 공공기관 낙찰 결과를 모아 평균·중위 낙찰률, 낙찰률 분포, 업체별 낙찰 점유와 집중도(HHI), 저가 낙찰 공고를 분석합니다. 응답은 summary·distribution·competitors·low_rate·insights 이며 원문 목록은 제공하지 않습니다. |
| [부정당제재 업체 조회](features/debarred-company/README.md) | `app.apick/debarred-company` | 1 | 사업자등록번호로 조회 시점에 유효한 부정당제재 여부를 확인합니다. 만료·해제 이력은 제공하지 않으며, 제재가 없으면 no_active_sanctions 로 정상 응답합니다. 응답은 business_no·checked_at·status·count·sanctions(number·name·agency·start_date·end_date·basis) 입니다. |
| [공시 이벤트 분석](features/dart-disclosure/README.md) | `app.apick/dart-disclosure` | 1 | 기업 공시를 유형별(자본변동·인수합병·소송·실적·정기공시 등)로 분류하고, 기업별 공시 밀도와 위험 공시 타임라인을 분석합니다. 응답은 summary·distribution·timeline·high_risk·insights 이며 원문 목록은 제공하지 않습니다. |
| [기업 스냅샷](features/dart-company/README.md) | `app.apick/dart-company` | 1 | 기업 개황에 최근 90일 공시 이벤트 요약과 위험 신호를 결합해 상장구분·업력·위험공시를 한 장으로 정리합니다. 응답은 company·recent_events·risk_flags·insights 이며, 최근 공시 조회가 실패하면 recent_events 는 null 입니다. |
| [재무 건전성 분석](features/dart-financials/README.md) | `app.apick/dart-financials` | 1 | 재무제표 계정에서 영업이익률·순이익률·부채비율·유동비율·ROE·ROA와 전기 대비 성장률을 계산하고 적자·과다부채 신호를 표시합니다. 응답은 summary·metrics·distribution·flags·insights 이며 계정 원문 목록은 제공하지 않습니다. |
| [기업 재무정보](features/corp-finance/README.md) | `app.apick/corp-finance` | 1 | 요약재무제표·재무상태표·손익계산서를 한 번에 조회하고 부채비율·영업이익률·ROA·ROE·전년 대비 성장률을 계산해 돌려줍니다. |
| [매매 시장 분석](features/rtms-trade/README.md) | `app.apick/rtms-trade` | 1 | 지역·월별 매매 실거래를 단지·면적대·가격대·층별로 집계해 ㎡당 중위가, 거래량, 직거래·해제 비중, 시세 이탈 거래를 분석합니다. 응답은 summary·distribution·complexes·anomalies·insights 이며 거래 원문 목록은 제공하지 않습니다. |
| [전월세 시장 분석](features/rtms-rent/README.md) | `app.apick/rtms-rent` | 1 | 지역·월별 전월세 실거래를 집계해 전세 비중, 보증금·월세 분포, 보증금 대비 연월세 비율, 갱신 계약 비중을 분석하고 같은 단지 매매가로 전세가율을 계산합니다. 응답은 summary·distribution·complexes·jeonse_ratio·insights 입니다. |
| [공시가격 추이 분석](features/public-price/README.md) | `app.apick/public-price` | 1 | Analyze Korean official property price history: yearly change rates, CAGR, trend and range. PNU의 공시가격을 여러 연도로 모아 연도별 변동률·연평균 변동률(CAGR)·추세·최고/최저를 분석합니다. 응답은 summary·series·metrics·insights 이며 priceYears 로 조회 연수(1~5, 기본 3)를 정합니다. 공동주택(apart)은 한 PNU 에 세대가 수천 개라 dongNm·hoNm 으로 동·호를 지정해야 합니다. |
| [토지 종합 분석](features/land-info/README.md) | `app.apick/land-info` | 1 | 필지의 지목·면적·용도지역·공시지가 이력·토지이동이력을 모아 공시지가 변동률·연평균 변동률·추세·규제 저촉을 분석합니다. pnu(19자리) 또는 address 중 하나가 필요하며, 분석 블록에 변동률·추세가 담깁니다. |
| [건축물대장 조회](features/bldrgst/README.md) | `app.apick/bldrgst` | 1 | Look up a Korean building register by parcel number or lot address. PNU 또는 시군구·법정동·번지로 표제부·총괄표제부·기본개요·층별개요·전유부·전유공용면적·주택가격·오수정화시설·부속지번·지역지구구역을 조회합니다. PNU(19자리) 또는 sigunguCd·bjdongCd 중 하나가 필요합니다. |
| [법원 경매 사건 조회](features/tool-court-auction/README.md) | `app.apick/tool-court-auction` | 1 | 법원 경매 사건번호와 법원(이름·코드)으로 사건 기본정보·매각기일·감정평가액·최저매각가격·진행상태를 조회합니다. 사건이 없으면 오류가 아니라 result 0·count 0 으로 응답하며, 정상 조회로 과금됩니다. |
| [법원 경매 신규·변경 피드](features/court-auction-changes/README.md) | `app.apick/court-auction-changes` | 1 | 지정한 시각(since) 이후 새로 올라오거나 매각기일·최저매각가격·매각결과가 바뀐 법원 경매 물건을 변경 기록 순서로 받습니다. 다음 호출은 응답의 next_cursor 를 보내면 중복·누락이 없습니다. 한 번에 최대 500건(limit)이며 변경이 없으면 빈 목록으로 응답하고 정상 조회로 과금됩니다. 매각·유찰 결과는 매각기일 다음날부터 최대 7일 동안만 제공됩니다. 정보 제공: 대한민국법원 법원경매정보. |
| [등기·증명서 발급확인](features/registry-doc-verify/README.md) | `app.apick/registry-doc-verify` | 1 | 증명서에 인쇄된 발급확인번호(12자리)로 발급 사실과 증명서 종류·발급일·등기소를 확인합니다. kind: realestate 부동산(기본), corporate 법인, movable 동산·채권담보. 증명서 원문은 돌려주지 않습니다. |
| [주소·필지 입지 분석](features/geocode/README.md) | `app.apick/geocode` | 1 | 주소를 필지로 확정하고 PNU를 행정구역·지번 구조로 분해해 법정동·지역코드·공시지가 단가·좌표·주소 정규화 여부를 함께 돌려줍니다. addrType: parcel 지번, road 도로명, auto 자동(기본). |
| [국세 증명서 원본 확인](features/tax-cert-verify/README.md) | `app.apick/tax-cert-verify` | 1 | 증명서에 인쇄된 발급번호(14자리)와 등록번호(주민 앞 6자리·사업자 10자리)로 납세증명서·소득금액증명·사업자등록증명 등 발급 사실을 확인합니다. 확인 결과는 verified(true 발급 사실 확인, false 발급 이력 없음)로 응답하며 증명서 원문은 돌려주지 않습니다. |
| [앱 리뷰 조회](features/app-reviews/README.md) | `app.apick/app-reviews` | 1 | Get iOS app metadata and customer reviews by numeric app id. iOS 앱 정보(평점·가격·장르)와 고객 리뷰를 함께 돌려줍니다. country 기본 kr, page 로 리뷰 페이지를 넘깁니다(최대 10). |
| [주소 표준화·코드 변환](features/geo-standardize/README.md) | `app.apick/geo-standardize` | 1 | 지번·도로명 주소를 표준 표기, 법정동·행정동·지역 코드, 좌표, 우편번호로 한 번에 분해합니다. 주소 대신 19자리 필지번호를 주면 좌표 조회 없이 코드만 만듭니다. |
| [대량 주소 좌표 변환](features/geo-batch-geocode/README.md) | `app.apick/geo-batch-geocode` | 1 | 주소 목록을 중복 제거해 최대 50건까지 한 번에 좌표·필지번호·행정코드로 바꾸고 성공·실패를 요약합니다. 엑셀·DB에 쌓인 주소를 한 번에 정리할 때 씁니다. |
| [좌표→주소·행정구역](features/geo-reverse/README.md) | `app.apick/geo-reverse` | 1 | 경위도 좌표를 지번·도로명 주소, 우편번호, 법정동·행정동 코드로 바꿉니다. 지도에서 고른 지점의 주소와 행정구역을 바로 확인할 때 씁니다. |
| [주소 검색·정규화](features/geo-address-search/README.md) | `app.apick/geo-address-search` | 1 | 도로명·지번 주소를 검색해 표준 주소, 필지번호, 지역코드, 좌표로 정리합니다. 도로명과 지번 결과를 합쳐 중복을 제거합니다. |
| [장소 검색·거리 정렬](features/geo-place-search/README.md) | `app.apick/geo-place-search` | 1 | 장소명으로 검색해 분류·주소·좌표를 정리하고, 기준점이 있으면 각 결과의 거리와 방위를 계산해 가까운 순으로 정렬합니다. radius 로 반경 밖 결과를 제외합니다. |
| [행정구역 코드 조회](features/geo-admin-code/README.md) | `app.apick/geo-admin-code` | 1 | 주소나 좌표에서 시도·시군구·읍면동·행정동 이름과 법정동코드·지역코드를 뽑습니다. lawdCd 는 실거래가 조회에 쓰는 지역코드입니다. |
| [주소 동일성 판정](features/geo-compare-address/README.md) | `app.apick/geo-compare-address` | 1 | 두 주소를 각각 좌표로 바꿔 같은 필지·같은 건물인지, 거리와 유사도는 얼마인지 판정합니다. 고객·거래처 주소 중복 정리에 씁니다. |
| [좌표 거리·면적 측량](features/geo-measure/README.md) | `app.apick/geo-measure` | 1 | 좌표 목록의 구간 거리·방위·총길이와 폐합 면적·중심점·경계 상자를 계산합니다. 지도에서 그린 경로나 필지 좌표를 바로 측량할 때 씁니다. |
| [GeoJSON 면적·포함 분석](features/geo-geojson-analyze/README.md) | `app.apick/geo-geojson-analyze` | 1 | Compute area, perimeter, centroid and bounding box of GeoJSON, check whether a point is inside, and return a simplified boundary. GeoJSON 의 면적·둘레·중심점·경계 상자를 계산하고, 지정점 포함 여부와 단순화 경계를 돌려줍니다. 면적은 m²·평·km² 로 함께 제공합니다. |
| [주소 품질 진단](features/geo-address-quality/README.md) | `app.apick/geo-address-quality` | 1 | 주소 목록의 유효성·완성도를 점수와 등급으로 진단하고, 찾지 못한 주소에는 대안 후보를 최대 3건 제시합니다. 고객 주소 데이터 정제에 씁니다. |
| [주소 자동완성](features/geo-address-autocomplete/README.md) | `app.apick/geo-address-autocomplete` | 1 | 입력 중인 주소의 도로명·지번 후보를 합쳐 일치도 순으로 제안합니다. 주소 입력 화면의 자동완성에 씁니다. |
| [행정구역 경계·면적 분석](features/geo-district-boundary/README.md) | `app.apick/geo-district-boundary` | 1 | 시도·시군구·읍면동 경계를 받아 면적·둘레·중심점·경계 상자를 계산하고 단순화한 GeoJSON 을 돌려줍니다. 정점이 3000개를 넘으면 자동으로 단순화합니다. |
| [주변 생활시설 분석](features/geo-neighborhood/README.md) | `app.apick/geo-neighborhood` | 1 | 기준 주소·좌표 반경 안의 편의점·지하철역·학교·병원·약국 등을 분류별로 찾아 가까운 순서와 평균 거리로 요약합니다. 상권·입지 분석에 씁니다. |
| [입지 종합 점수](features/geo-site-score/README.md) | `app.apick/geo-site-score` | 1 | 후보지 여러 곳을 같은 기준으로 비교할 때 씁니다. |
| [주소록 중복·권역 정비](features/geo-address-cleanup/README.md) | `app.apick/geo-address-cleanup` | 1 | 여러 표기의 주소록을 지점 단위로 정리할 때 씁니다. |
| [현금영수증 소득공제 내역 인증 요청](features/req-cash-receipt-deduction/README.md) | `app.apick/req-cash-receipt-deduction` | 1 | 현금영수증 소득공제 내역을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_cash_receipt_deduction에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. |
| [현금영수증 소득공제 내역 결과](features/get-cash-receipt-deduction/README.md) | `app.apick/get-cash-receipt-deduction` | 1 | req_cash_receipt_deduction의 transactionId로 승인 상태와 현금영수증 소득공제 내역 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. 최초 결과 반환 시 과금되며 유효기간 내 재조회는 무료입니다. resultAvailable과 status, errorCode를 확인하세요. 결과는 result.cashReceiptDeduction에 있으며 resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새 인증 접수가 필요합니다. |
| [국세 신고내역 조회 인증 요청](features/req-tax-return-history/README.md) | `app.apick/req-tax-return-history` | 1 | 국세 신고내역 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_tax_return_history에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. |
| [국세 신고내역 조회 결과](features/get-tax-return-history/README.md) | `app.apick/get-tax-return-history` | 1 | req_tax_return_history의 transactionId로 승인 상태와 국세 신고내역 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. 최초 결과 반환 시 과금되며 유효기간 내 재조회는 무료입니다. resultAvailable과 status, errorCode를 확인하세요. 결과는 result.taxReturnHistory에 있으며 resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새 인증 접수가 필요합니다. |
| [재직·보험료 확인 인증 요청](features/req-employment/README.md) | `app.apick/req-employment` | 1 | 재직·보험료 확인을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_employment에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. |
| [재직·보험료 확인 결과](features/get-employment/README.md) | `app.apick/get-employment` | 1 | req_employment의 transactionId로 승인 상태와 재직·보험료 확인 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. 최초 결과 반환 시 과금되며 유효기간 내 재조회는 무료입니다. resultAvailable과 status, errorCode를 확인하세요. 결과는 result.employment에 있으며 resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새 인증 접수가 필요합니다. |
| [금융소득(이자·배당) 조회 인증 요청](features/req-personal-income/README.md) | `app.apick/req-personal-income` | 1 | 금융소득(이자·배당) 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_personal_income에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. |
| [금융소득(이자·배당) 조회 결과](features/get-personal-income/README.md) | `app.apick/get-personal-income` | 1 | req_personal_income의 transactionId로 승인 상태와 금융소득(이자·배당) 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. 최초 결과 반환 시 과금되며 유효기간 내 재조회는 무료입니다. resultAvailable과 status, errorCode를 확인하세요. 결과는 result.personalIncome에 있으며 resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새 인증 접수가 필요합니다. |
| [국민연금 가입내역 조회 인증 요청](features/req-nps-join-history/README.md) | `app.apick/req-nps-join-history` | 1 | 국민연금 가입내역 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nps_join_history에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. |
| [국민연금 가입내역 조회 결과](features/get-nps-join-history/README.md) | `app.apick/get-nps-join-history` | 1 | req_nps_join_history의 transactionId로 승인 상태와 국민연금 가입내역 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. 최초 결과 반환 시 과금되며 유효기간 내 재조회는 무료입니다. resultAvailable과 status, errorCode를 확인하세요. 결과는 result.npsJoinHistory에 있으며 resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새 인증 접수가 필요합니다. |
| [국민연금 소득공제용 납부확인서 인증 요청](features/req-nps-deduction-cert/README.md) | `app.apick/req-nps-deduction-cert` | 1 | 국민연금 소득공제용 납부확인서를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nps_deduction_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. |
| [국민연금 소득공제용 납부확인서 결과](features/get-nps-deduction-cert/README.md) | `app.apick/get-nps-deduction-cert` | 1 | req_nps_deduction_cert의 transactionId로 승인 상태와 국민연금 소득공제용 납부확인서 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. 최초 결과 반환 시 과금되며 유효기간 내 재조회는 무료입니다. resultAvailable과 status, errorCode를 확인하세요. 결과는 result.npsDeductionCert에 있으며 resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새 인증 접수가 필요합니다. |
| [국민연금 경력 이력 조회 인증 요청](features/req-nps-career-history/README.md) | `app.apick/req-nps-career-history` | 1 | 국민연금 경력 이력 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nps_career_history에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. |
| [국민연금 경력 이력 조회 결과](features/get-nps-career-history/README.md) | `app.apick/get-nps-career-history` | 1 | req_nps_career_history의 transactionId로 승인 상태와 국민연금 경력 이력 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. 최초 결과 반환 시 과금되며 유효기간 내 재조회는 무료입니다. resultAvailable과 status, errorCode를 확인하세요. 결과는 result.npsCareerHistory에 있으며 resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새 인증 접수가 필요합니다. |
| [국민연금 가입자 가입증명 발급 인증 요청](features/req-nps-join-cert/README.md) | `app.apick/req-nps-join-cert` | 1 | 국민연금 가입자 가입증명 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nps_join_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. |
| [국민연금 가입자 가입증명 발급 결과](features/get-nps-join-cert/README.md) | `app.apick/get-nps-join-cert` | 1 | req_nps_join_cert의 transactionId로 승인 상태와 국민연금 가입자 가입증명 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. 최초 결과 반환 시 과금되며 유효기간 내 재조회는 무료입니다. resultAvailable과 status, errorCode를 확인하세요. 결과는 result.npsJoinCert에 있으며 resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새 인증 접수가 필요합니다. |
| [국민연금 연금산정용 가입내역 확인서 발급 인증 요청](features/req-nps-career-cert/README.md) | `app.apick/req-nps-career-cert` | 1 | 국민연금 연금산정용 가입내역 확인서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nps_career_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. |
| [국민연금 연금산정용 가입내역 확인서 발급 결과](features/get-nps-career-cert/README.md) | `app.apick/get-nps-career-cert` | 1 | req_nps_career_cert의 transactionId로 승인 상태와 국민연금 연금산정용 가입내역 확인서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. 최초 결과 반환 시 과금되며 유효기간 내 재조회는 무료입니다. resultAvailable과 status, errorCode를 확인하세요. 결과는 result.npsCareerCert에 있으며 resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새 인증 접수가 필요합니다. |
| [국민연금 일시금 지급내역 발급 인증 요청](features/req-nps-lump-sum-cert/README.md) | `app.apick/req-nps-lump-sum-cert` | 1 | 국민연금 일시금 지급내역 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nps_lump_sum_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. |
| [국민연금 일시금 지급내역 발급 결과](features/get-nps-lump-sum-cert/README.md) | `app.apick/get-nps-lump-sum-cert` | 1 | req_nps_lump_sum_cert의 transactionId로 승인 상태와 국민연금 일시금 지급내역 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. 최초 결과 반환 시 과금되며 유효기간 내 재조회는 무료입니다. resultAvailable과 status, errorCode를 확인하세요. 결과는 result.npsLumpSumCert에 있으며 resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새 인증 접수가 필요합니다. |
| [국민연금 개인회생 신청용 확인서 발급 인증 요청](features/req-nps-rehabilitation-cert/README.md) | `app.apick/req-nps-rehabilitation-cert` | 1 | 국민연금 개인회생 신청용 확인서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nps_rehabilitation_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. |
| [국민연금 개인회생 신청용 확인서 발급 결과](features/get-nps-rehabilitation-cert/README.md) | `app.apick/get-nps-rehabilitation-cert` | 1 | req_nps_rehabilitation_cert의 transactionId로 승인 상태와 국민연금 개인회생 신청용 확인서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. 최초 결과 반환 시 과금되며 유효기간 내 재조회는 무료입니다. resultAvailable과 status, errorCode를 확인하세요. 결과는 result.npsRehabilitationCert에 있으며 resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새 인증 접수가 필요합니다. |
| [국민연금 연금소득 원천징수영수증 발급 인증 요청](features/req-nps-pension-tax-cert/README.md) | `app.apick/req-nps-pension-tax-cert` | 1 | 국민연금 연금소득 원천징수영수증 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nps_pension_tax_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. |
| [국민연금 연금소득 원천징수영수증 발급 결과](features/get-nps-pension-tax-cert/README.md) | `app.apick/get-nps-pension-tax-cert` | 1 | req_nps_pension_tax_cert의 transactionId로 승인 상태와 국민연금 연금소득 원천징수영수증 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. 최초 결과 반환 시 과금되며 유효기간 내 재조회는 무료입니다. resultAvailable과 status, errorCode를 확인하세요. 결과는 result.npsPensionTaxCert에 있으며 resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새 인증 접수가 필요합니다. |
| [국민연금 수급증명서 재발급 인증 요청](features/req-nps-pension-payment-cert/README.md) | `app.apick/req-nps-pension-payment-cert` | 1 | 국민연금 수급증명서 재발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nps_pension_payment_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. |
| [국민연금 수급증명서 재발급 결과](features/get-nps-pension-payment-cert/README.md) | `app.apick/get-nps-pension-payment-cert` | 1 | req_nps_pension_payment_cert의 transactionId로 승인 상태와 국민연금 수급증명서 재발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. 최초 결과 반환 시 과금되며 유효기간 내 재조회는 무료입니다. resultAvailable과 status, errorCode를 확인하세요. 결과는 result.npsPensionPaymentCert에 있으며 resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새 인증 접수가 필요합니다. |
| [국민연금 가입자증명서 발급 인증 요청](features/req-nps-member-cert/README.md) | `app.apick/req-nps-member-cert` | 1 | 국민연금 가입자증명서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nps_member_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. |
| [국민연금 가입자증명서 발급 결과](features/get-nps-member-cert/README.md) | `app.apick/get-nps-member-cert` | 1 | req_nps_member_cert의 transactionId로 승인 상태와 국민연금 가입자증명서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. 최초 결과 반환 시 과금되며 유효기간 내 재조회는 무료입니다. resultAvailable과 status, errorCode를 확인하세요. 결과는 result.npsMemberCert에 있으며 resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새 인증 접수가 필요합니다. |
| [국민연금보험료 납부확인서 발급 인증 요청](features/req-nps-paid-cert/README.md) | `app.apick/req-nps-paid-cert` | 1 | 국민연금보험료 납부확인서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nps_paid_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. |
| [국민연금보험료 납부확인서 발급 결과](features/get-nps-paid-cert/README.md) | `app.apick/get-nps-paid-cert` | 1 | req_nps_paid_cert의 transactionId로 승인 상태와 국민연금보험료 납부확인서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. 최초 결과 반환 시 과금되며 유효기간 내 재조회는 무료입니다. resultAvailable과 status, errorCode를 확인하세요. 결과는 result.npsPaidCert에 있으며 resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새 인증 접수가 필요합니다. |
| [국민연금보험료 미납증명 발급 인증 요청](features/req-nps-contribution-unpaid-cert/README.md) | `app.apick/req-nps-contribution-unpaid-cert` | 1 | 국민연금보험료 미납증명 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nps_contribution_unpaid_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. |
| [국민연금보험료 미납증명 발급 결과](features/get-nps-contribution-unpaid-cert/README.md) | `app.apick/get-nps-contribution-unpaid-cert` | 1 | req_nps_contribution_unpaid_cert의 transactionId로 승인 상태와 국민연금보험료 미납증명 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. 최초 결과 반환 시 과금되며 유효기간 내 재조회는 무료입니다. resultAvailable과 status, errorCode를 확인하세요. 결과는 result.npsContributionUnpaidCert에 있으며 resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새 인증 접수가 필요합니다. |
| [운전면허 조회 인증 요청](features/req-driving-license/README.md) | `app.apick/req-driving-license` | 1 | 운전면허 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_driving_license에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. |
| [운전면허 조회 결과](features/get-driving-license/README.md) | `app.apick/get-driving-license` | 1 | req_driving_license의 transactionId로 승인 상태와 운전면허 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. 최초 결과 반환 시 과금되며 유효기간 내 재조회는 무료입니다. resultAvailable과 status, errorCode를 확인하세요. 결과는 result.drivingLicense에 있으며 resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새 인증 접수가 필요합니다. |
| [국가 건강검진 결과 조회 인증 요청](features/req-health-checkup/README.md) | `app.apick/req-health-checkup` | 1 | 국가 건강검진 결과 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_health_checkup에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. |
| [국가 건강검진 결과 조회 결과](features/get-health-checkup/README.md) | `app.apick/get-health-checkup` | 1 | req_health_checkup의 transactionId로 승인 상태와 국가 건강검진 결과 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. 최초 결과 반환 시 과금되며 유효기간 내 재조회는 무료입니다. resultAvailable과 status, errorCode를 확인하세요. 결과는 result.healthCheckup에 있으며 resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새 인증 접수가 필요합니다. |
| [소득 증빙서류 통합발급 인증 요청](features/req-income-cert-bundle/README.md) | `app.apick/req-income-cert-bundle` | 1 | 소득 증빙서류 통합발급을 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 증명 2종을 차례로 발급합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_income_cert_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. |
| [소득 증빙서류 통합발급 결과](features/get-income-cert-bundle/README.md) | `app.apick/get-income-cert-bundle` | 1 | req_income_cert_bundle의 transactionId로 승인 상태와 소득 증빙서류 통합발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. 최초 결과 반환 시 과금되며 유효기간 내 재조회는 무료입니다. resultAvailable과 status, errorCode를 확인하세요. 결과는 증명마다 result.incomeAmountCert·result.pensionCreditCert에 따로 있습니다. 일부만 발급되면 status가 PARTIAL_SUCCESS이며 결과 단가는 그대로 청구되고, resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새 인증 접수가 필요합니다. |
| [사업자 증빙서류 통합발급 인증 요청](features/req-business-cert-bundle/README.md) | `app.apick/req-business-cert-bundle` | 1 | 사업자 증빙서류 통합발급을 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 증명 3종을 차례로 발급합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_business_cert_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. |
| [사업자 증빙서류 통합발급 결과](features/get-business-cert-bundle/README.md) | `app.apick/get-business-cert-bundle` | 1 | req_business_cert_bundle의 transactionId로 승인 상태와 사업자 증빙서류 통합발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. 최초 결과 반환 시 과금되며 유효기간 내 재조회는 무료입니다. resultAvailable과 status, errorCode를 확인하세요. 결과는 증명마다 result.businessRegistrationCert·result.vatTaxBaseCert·result.financialStatementCert에 따로 있습니다. 일부만 발급되면 status가 PARTIAL_SUCCESS이며 결과 단가는 그대로 청구되고, resultExpiresAt 이후에는... |
| [국민연금 통합조회 인증 요청](features/req-nps-bundle/README.md) | `app.apick/req-nps-bundle` | 1 | 국민연금 통합조회를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 증명 3종을 차례로 발급합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nps_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. |
| [국민연금 통합조회 결과](features/get-nps-bundle/README.md) | `app.apick/get-nps-bundle` | 1 | req_nps_bundle의 transactionId로 승인 상태와 국민연금 통합조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. 최초 결과 반환 시 과금되며 유효기간 내 재조회는 무료입니다. resultAvailable과 status, errorCode를 확인하세요. 결과는 증명마다 result.npsJoinHistory·result.npsDeductionCert·result.npsCareerHistory에 따로 있습니다. 일부만 발급되면 status가 PARTIAL_SUCCESS이며 결과 단가는 그대로 청구되고, resultExpiresAt 이후에는 RESULT_EXPIRED가 반환되어 새 인증 접수가 필요합니다. |
| [개인 국세 통합조회 인증 요청](features/req-tax-bundle/README.md) | `app.apick/req-tax-bundle` | 1 | 개인 국세 통합조회를 위한 본인 간편인증을 요청합니다. products 로 조회할 상품을 고르면 고른 상품만 승인 한 번으로 실행하고, 단가는 고른 상품 단가의 합입니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_hometax_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. |
| [개인 국세 통합조회 결과](features/get-tax-bundle/README.md) | `app.apick/get-tax-bundle` | 1 | req_hometax_bundle의 transactionId로 승인 상태와 개인 국세 통합조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. 최초 결과 반환 시 과금되며 유효기간 내 재조회는 무료입니다. resultAvailable과 status, errorCode를 확인하세요. 결과는... |
| [사업자 국세 통합조회 인증 요청](features/req-tax-biz-bundle/README.md) | `app.apick/req-tax-biz-bundle` | 1 | 사업자 국세 통합조회를 위한 본인 간편인증을 요청합니다. products 로 조회할 상품을 고르면 고른 상품만 승인 한 번으로 실행하고, 단가는 고른 상품 단가의 합입니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_hometax_biz_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. |
| [사업자 국세 통합조회 결과](features/get-tax-biz-bundle/README.md) | `app.apick/get-tax-biz-bundle` | 1 | req_hometax_biz_bundle의 transactionId로 승인 상태와 사업자 국세 통합조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. 최초 결과 반환 시 과금되며 유효기간 내 재조회는 무료입니다. resultAvailable과 status, errorCode를 확인하세요. 결과는... |
| [교통민원 통합조회 인증 요청](features/req-license-fine-bundle/README.md) | `app.apick/req-license-fine-bundle` | 1 | 교통민원 통합조회를 위한 본인 간편인증을 요청합니다. products 로 조회할 상품을 고르면 고른 상품만 승인 한 번으로 실행하고, 단가는 고른 상품 단가의 합입니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_efine_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. |
| [교통민원 통합조회 결과](features/get-license-fine-bundle/README.md) | `app.apick/get-license-fine-bundle` | 1 | req_efine_bundle의 transactionId로 승인 상태와 교통민원 통합조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. 최초 결과 반환 시 과금되며 유효기간 내 재조회는 무료입니다. resultAvailable과 status, errorCode를 확인하세요. 결과는... |
| [부동산종합보고서 접수](features/land-report-jobs-create/README.md) | `app.apick/land-report-jobs-create` | 1 | Submit a real estate comprehensive report (부동산종합보고서) request for a land/building lot by legal district code (bjd_code) and lot number. 법정동코드와 지번으로 토지·건물의 대장 정보를 모은 PDF 보고서 접수를 하고 100P를 예약합니다. 처리(보통 1분 이내) 뒤 kras_report_jobs_status 로 JSON 결과를, kras_report_jobs_pdf 로 PDF 를 받습니다. 지원 지역은 서울·부산·대구·인천·대전·세종·울산·경기·강원·충북·경북·경남·광주(5개 구)입니다. 충남·전북·제주·전남은 준비 뒤 열립니다. 실패하거나 접수 후 24시간 안에 처리되지 않으면 전액 환불됩니다.... |
| [부동산종합보고서 결과 조회](features/land-report-jobs-status/README.md) | `app.apick/land-report-jobs-status` | 1 | Get the result of a real estate comprehensive report (부동산종합보고서) job. 접수 응답의 job_id 로 상태·JSON 결과를 조회합니다. waiting·processing 이면 HTTP 202 와 estimate_seconds 를 돌려주고, completed 면 result(무손실 JSON)와 pdf_available 을 돌려줍니다. failed 면 오류와 사유가 오며 접수 때 예약한 포인트는 환불됩니다. |
| [부동산종합보고서 PDF 다운로드](features/land-report-jobs-pdf/README.md) | `app.apick/land-report-jobs-pdf` | 1 | Download the PDF of a completed real estate comprehensive report (부동산종합보고서) job. 완료된 작업의 PDF 를 받습니다. 아직 완료되지 않았거나 보관 기한(24시간)이 지나면 오류가 납니다. |
| [도메인으로 IP 조회](features/nslookup/README.md) | `app.apick/nslookup` | 1 | 도메인에 현재 등록된 IP 주소 목록을 조회합니다. 도메인 형식이 아닌 값은 오류로 응답합니다. |
| [IP로 도메인 조회](features/reverse-ip/README.md) | `app.apick/reverse-ip` | 1 | 특정 IP에 등록된 도메인 이력 정보를 조회합니다. IP 주소 형식만 허용됩니다. |
| [IP 평판 조회](features/ip-intel/README.md) | `app.apick/ip-intel` | 1 | Summarize IP reputation: country, ISP, ASN, and Tor/VPN/proxy/hosting signals. IP 하나로 국가·ISP·ASN 과 Tor·VPN·프록시·호스팅 사용 여부를 판정합니다. |
| [URL HTML 추출](features/url-html/README.md) | `app.apick/url-html` | 1 | 입력한 URL의 페이지를 열어 HTML을 추출해 반환합니다. |
| [URL 화면캡처](features/url-screenshot/README.md) | `app.apick/url-screenshot` | 1 | 입력한 URL의 화면을 캡처해 JPEG 이미지로 반환합니다. |
| [URL 유사도 비교](features/url-similarity/README.md) | `app.apick/url-similarity` | 1 | 입력한 두 사이트 페이지의 유사 여부를 분석해 유사도 결과를 반환합니다. 피싱·복제 사이트 판별 등에 활용할 수 있습니다. |
| [구글 뉴스 검색](features/google-news-search/README.md) | `app.apick/google-news-search` | 1 | 키워드의 구글 뉴스 검색 결과(제목·언론사·게시 시각·링크)를 조회합니다. |
| [구글 쇼핑 검색](features/google-shopping-search/README.md) | `app.apick/google-shopping-search` | 1 | 키워드의 구글 쇼핑 검색 결과(상품명·가격·판매처·평점·링크)를 조회합니다. |
| [구글 지도 장소 검색](features/google-maps-search/README.md) | `app.apick/google-maps-search` | 1 | 키워드의 구글 지도 장소(상호·주소·전화·평점·리뷰 수·영업시간·좌표)를 최대 20곳 조회합니다. 지도 페이지 렌더링 때문에 보통 15~25초, 최대 25초 안에 응답합니다. |
| [구글 검색 순위 확인](features/google-rank-check/README.md) | `app.apick/google-rank-check` | 1 | 키워드로 구글을 검색했을 때 지정한 도메인이 1~100위 중 몇 위에 노출되는지 확인합니다. 순위를 정하는 데 필요한 구간을 모두 확인하지 못하면 결과 없이 실패로 끝나며 과금되지 않습니다. |
| [유튜브 계정 정보 조회](features/crawl-youtube/README.md) | `app.apick/crawl-youtube` | 1 | 유튜브 계정(채널) 정보와 최근 게시한 동영상 정보를 조회해 반환합니다. |
| [유튜브 재생목록 조회](features/youtube-playlist/README.md) | `app.apick/youtube-playlist` | 1 | 유튜브 공개 재생목록의 제목·채널·영상 수와 수록 영상 목록을 조회합니다. |
| [유튜브 해시태그 영상 조회](features/youtube-hashtag/README.md) | `app.apick/youtube-hashtag` | 1 | 유튜브 해시태그 페이지에 올라온 영상 목록을 조회합니다. |
| [유튜브 댓글 조회](features/youtube-comments/README.md) | `app.apick/youtube-comments` | 1 | 유튜브 공개 영상의 댓글을 인기순 또는 최신순으로 조회합니다. |
| [인스타그램 프로필 조회](features/instagram-profile/README.md) | `app.apick/instagram-profile` | 1 | 인스타그램 공개 계정의 팔로워·팔로잉·게시물 수·소개·인증 여부와 최근 게시물 12개를 조회합니다. 처리에 보통 3~5초가 걸립니다. |
| [인스타그램 게시물·릴스 조회](features/instagram-post/README.md) | `app.apick/instagram-post` | 1 | 인스타그램 게시물·릴스 주소로 좋아요·댓글 수·조회수·캡션·해시태그·미디어 주소를 조회합니다. |
| [아마존 상품 정보 조회](features/amazon-product/README.md) | `app.apick/amazon-product` | 1 | 아마존 상품 주소 또는 ASIN 으로 상품명·가격·평점·리뷰 수·재고·판매자·특징·이미지를 조회합니다. |
| [X 프로필 조회](features/x-profile/README.md) | `app.apick/x-profile` | 1 | X (Twitter) public profile: followers, following, posts count, bio, verification and recent posts with engagement. X 공개 계정의 팔로워·팔로잉·게시물 수·소개·인증 여부와 최근 게시물 반응 지표를 조회합니다. |
| [X 게시물 조회](features/x-post/README.md) | `app.apick/x-post` | 1 | X (Twitter) post by URL: text, time, likes, reposts, replies, views, hashtags and media URLs. X 게시물 주소로 본문·작성 시각·좋아요·리포스트·답글·조회수·해시태그·미디어 주소를 조회합니다. |
| [쿠팡 상품 조회](features/coupang-product/README.md) | `app.apick/coupang-product` | 1 | 쿠팡 상품 주소 또는 상품번호로 상품명·정가·판매가·할인율·평점·리뷰 수·재고·판매자·옵션·카테고리·이미지를 조회합니다. 품절 상품도 정상 응답이며 과금됩니다(is_in_stock false, 판매가 빈 값 가능). |
| [링크드인 회사 조회](features/linkedin-company/README.md) | `app.apick/linkedin-company` | 1 | 링크드인 회사 주소로 회사명·소개·업종·규모·본사·팔로워·임직원 수·특기·최근 소식을 조회합니다. |
| [링크드인 채용공고 조회](features/linkedin-job/README.md) | `app.apick/linkedin-job` | 1 | 링크드인 채용공고 주소로 직무·회사·근무지·고용형태·경력수준·산업·공고 본문·게시일·지원자 수를 조회합니다. |
| [웹페이지 캡처+텍스트 좌표](features/web-capture-extract/README.md) | `app.apick/web-capture-extract` | 1 | 웹페이지 전체 화면 이미지와 화면에 보이는 제목·문단·목록·표의 글자와 위치를 함께 반환합니다. 이미지 위에 글자 위치를 표시하거나 화면 구성을 분석할 때 사용합니다. |
| [웹페이지 본문 추출(Markdown·JSON)](features/web-scrape/README.md) | `app.apick/web-scrape` | 1 | 한 URL의 본문을 메뉴·광고를 걷어 내고 Markdown·텍스트·링크·메타데이터로 돌려줍니다. 자바스크립트로 그리는 화면은 브라우저로 렌더링합니다. 웹페이지, Markdown, 본문 추출, AI 학습, 웹 데이터 API. |
| [URL 리더(Jina 호환)](features/web-reader/README.md) | `app.apick/web-reader` | 1 | URL 하나를 본문 Markdown으로 바꿔 돌려줍니다. r.jina.ai 처럼 주소 앞에 붙여 쓰는 방식과 같은 결과를 JSON으로 제공합니다. Reader, Markdown, LLM, Jina 대체. |
| [사이트 URL 지도](features/web-map/README.md) | `app.apick/web-map` | 1 | robots.txt·sitemap을 따라 사이트의 URL 목록을 모읍니다. sitemap이 없으면 첫 화면 링크로 대체합니다. sitemap, URL 목록, 탐색 준비, 웹 데이터 API. |
| [페이지 링크 추출](features/web-links/README.md) | `app.apick/web-links` | 1 | 한 페이지의 링크를 절대 주소·표시 글자와 함께 돌려줍니다. 같은 사이트만 고를 수 있습니다. 링크 추출, 내부 링크, 사이트 분석. |
| [페이지 메타데이터](features/web-metadata/README.md) | `app.apick/web-metadata` | 1 | 제목·설명·OG·Twitter·canonical·JSON-LD·언어·응답 상태를 한 번에 돌려줍니다. 메타데이터, OG, JSON-LD, SEO. |
| [사이트맵 URL 목록](features/web-sitemap/README.md) | `app.apick/web-sitemap` | 1 | robots.txt 의 Sitemap 지시와 sitemap index 를 따라 URL 만 빠르게 모읍니다. sitemap, 색인, URL. |
| [PDF 텍스트 추출](features/web-parse-pdf/README.md) | `app.apick/web-parse-pdf` | 1 | PDF URL의 글자를 뽑아 텍스트·Markdown으로 돌려줍니다. 이미지 스캔 PDF는 OCR 없이 처리하지 않습니다. PDF, 텍스트 추출, 문서. |
| [페이지 변경 감지](features/web-diff/README.md) | `app.apick/web-diff` | 1 | 이전 스냅샷 텍스트와 현재 URL(또는 현재 텍스트)을 비교해 바뀐 줄을 돌려줍니다. 변경 감지, diff, 모니터링, 웹 데이터 API. |
| [구조화 데이터 추출](features/web-extract/README.md) | `app.apick/web-extract` | 1 | 선택자(schema) 또는 프롬프트·스키마 설명으로 페이지에서 원하는 값만 뽑습니다. URLs 여러 개와 웹검색 기반 추출도 요청 안에서 처리합니다. 구조화 추출, 선택자, 프롬프트 추출, JSON-LD, 웹 데이터 API. |
| [사이트 내 검색](features/web-site-search/README.md) | `app.apick/web-site-search` | 1 | 사이트맵·링크에서 검색어가 들어간 URL을 찾아 상위 몇 건의 본문을 가져옵니다. 사이트 검색, 본문, 웹 데이터 API. |
| [한국형 웹 검색](features/web-search/README.md) | `app.apick/web-search` | 1 | 네이버·다음·구글에서 검색해 제목·링크·스니펫을 요청 안에서 바로 돌려줍니다. 검색, 네이버, 다음, 구글, 웹 검색 API. |
| [사이트 전체 페이지 탐색](features/web-crawl/README.md) | `app.apick/web-crawl` | 1 | 한 사이트를 깊이·페이지 수 조건으로 따라가며 본문을 요청 안에서 모읍니다. 전체 탐색, 넓이 우선, 대량 페이지, 웹 데이터 API. |
| [여러 URL 한 번에](features/web-batch-scrape/README.md) | `app.apick/web-batch-scrape` | 1 | 최대 50개 URL의 본문을 요청 안에서 한 번에 모읍니다. 배치, 대량 페이지, 웹 데이터 API. |
| [llms.txt 생성](features/web-llmstxt/README.md) | `app.apick/web-llmstxt` | 1 | 사이트의 주요 페이지를 읽어 AI 에이전트용 llms.txt(목록)와 llms-full.txt(본문 전체)를 만들어 줍니다. llms.txt, AI 검색 최적화, 사이트 요약, 웹 데이터 API. |
| [딥 리서치(근거 링크 포함 종합 답변)](features/web-research/README.md) | `app.apick/web-research` | 1 | 질문 하나로 웹을 검색하고 상위 페이지를 읽은 뒤, 근거 번호를 단 종합 답변을 돌려줍니다. 딥 리서치, 요약, AI 에이전트, 웹 데이터 API. |
| [가격 변동 감지](features/price-watch/README.md) | `app.apick/price-watch` | 1 | 상품 페이지에서 가격을 뽑아 이전 값과 비교합니다. 셀렉터를 주면 그 값을, 없으면 JSON-LD·본문 패턴을 씁니다. 가격 추적, 경쟁사, 셀러. |
| [네이버 검색 순위](features/naver-rank/README.md) | `app.apick/naver-rank` | 1 | 네이버 검색 결과 상위 노출(제목·링크·요약)을 돌려줍니다. 네이버, 순위, SEO. |
| [채용공고 검색](features/job-postings/README.md) | `app.apick/job-postings` | 1 | 국내 채용공고를 검색해 기업·직무·지역·마감일을 돌려줍니다. 채용, 리드, 영업. |
| [채용 증가 신호](features/hiring-signal/README.md) | `app.apick/hiring-signal` | 1 | 기업별 채용공고 수와 직무 분포로 성장 신호를 계산합니다. 채용, 성장 신호, 리드. |
| [정부 지원사업 공고](features/subsidy-program/README.md) | `app.apick/subsidy-program` | 1 | 기업마당 공개 피드에서 지원사업 공고를 검색해 제목·기관·기간·링크를 돌려줍니다. 지원사업, 정부, 컨설팅. |
| [기업 뉴스 조회](features/company-news/README.md) | `app.apick/company-news` | 1 | 기업명으로 최근 뉴스를 모아 제목·날짜·언론사·링크를 돌려줍니다. 뉴스, 기업, 모니터링. |
| [중고차 시세](features/used-car-price/README.md) | `app.apick/used-car-price` | 1 | 차종·연식 기준 중고차 매물 가격 분포와 평균 시세를 돌려줍니다. 중고차, 시세, 매물. |
| [차종별 시세 추이](features/car-market-trend/README.md) | `app.apick/car-market-trend` | 1 | 차종별 매물 가격을 연식 구간으로 나눠 추이를 계산합니다. 중고차, 추이, 시세. |
| [학교 기본정보·위치 조회](features/apt-school/README.md) | `app.apick/apt-school` | 1 | 학교명(최대 10개)으로 NEIS 기본정보(주소·전화·홈페이지·설립 구분)를 돌려줍니다. 교육청 API가 일시 오류면 VWorld 장소 검색으로 주소·좌표만 대신 돌려줍니다. 통학구역·배정 정보는 포함하지 않습니다. 학군, 학교, 부동산. |
| [상권 업종 분석](features/commercial-zone/README.md) | `app.apick/commercial-zone` | 1 | 반경 내 점포 수와 업종 밀집도, 단위 면적당 점포 밀도를 공개 상가업소 목록으로 계산합니다. 상권, 업종, 창업. |
| [경매 수익성 분석](features/auction-insight/README.md) | `app.apick/auction-insight` | 1 | 경매 물건의 감정가·최저입찰가·유찰 횟수에 같은 지역 낙찰가율을 적용해 예상 낙찰가와 최저가 대비 격차를 계산합니다. 경매, 수익성, 투자. |
| [지역 부동산 뉴스](features/realestate-news/README.md) | `app.apick/realestate-news` | 1 | 지역·정책 키워드로 최근 부동산 뉴스를 모읍니다. 부동산, 뉴스, 정책. |
| [TTS 작업 접수](features/tts-jobs-create/README.md) | `app.apick/tts-jobs-create` | 1 | 한국어 TTS를 접수합니다. 기본 정규화 스킬이 발음을 다듬으며 추가 요금이 합산됩니다. normalize_text=false로 끌 수 있습니다. 완료 후 MP3와 원문 ASS를 공통 API로 받습니다. 서버 오류로 최종 실패하면 정규화까지 전액 환불하고, 연결 종료는 정상 과금합니다. |
| [Gemini TTS 작업 접수](features/tts-gemini-create/README.md) | `app.apick/tts-gemini-create` | 1 | Gemini 음성에 목소리·낭독 스타일·본문 또는 화자별 발화를 전달합니다. 기본 on 정규화는 합계 2,000자 한도와 스킬 요금이 적용됩니다. 꺼도 MP3·원문 ASS 결과 구조는 같습니다. |
| [Gemini TTS 목소리 목록](features/tts-gemini-voices/README.md) | `app.apick/tts-gemini-voices` | 1 | 공개 기본·확장 목소리, 성별·공식 음색, 검증 시각을 조회합니다. 연령은 별도 검수된 경우에만 표시합니다. |
| [ChatGPT TTS 작업 접수](features/tts-openai-create/README.md) | `app.apick/tts-openai-create` | 1 | ChatGPT 음성으로 목소리·낭독 스타일·본문 또는 발화를 전달합니다. 기본 on 정규화는 합계 2,000자 한도와 스킬 요금이 적용됩니다. 꺼도 MP3·원문 ASS 결과 구조는 같습니다. |
| [ChatGPT TTS 목소리 목록](features/tts-openai-voices/README.md) | `app.apick/tts-openai-voices` | 1 | ChatGPT TTS에서 사용할 수 있는 목소리와 음색 특성을 조회합니다. |
| [TTS 표현·화자 옵션](features/tts-options/README.md) | `app.apick/tts-options` | 1 | Gemini·ChatGPT의 표현 옵션과 화자 수 제한을 조회합니다. 수치 입력이 정밀한 음향 조절을 보장하지는 않습니다. |
| [TTS 예상 요금](features/tts-quote/README.md) | `app.apick/tts-quote` | 1 | 합성·정규화 예상 요금과 최대 예약금을 조회합니다. 실제 정산액은 완료된 작업의 billing을 확인하세요. |
| [TTS 작업 상태 조회](features/tts-jobs-status/README.md) | `app.apick/tts-jobs-status` | 1 | Get the public status and result availability of a TTS job. TTS 작업의 waiting, processing, completed, cancelled, failed 상태와 MP3·ASS 자막 준비 여부를 조회합니다. |
| [TTS 작업 취소](features/tts-jobs-cancel/README.md) | `app.apick/tts-jobs-cancel` | 1 | waiting 또는 processing TTS 작업에 취소를 요청합니다. 이미 수행한 유료 처리분은 정산하고 미사용 예약금은 해제합니다. 연결 종료만으로는 취소되지 않습니다. |
| [TTS MP3 결과 다운로드](features/tts-jobs-result/README.md) | `app.apick/tts-jobs-result` | 1 | 완료된 TTS MP3 결과를 base64로 한 번 내려받습니다. 호출이 시작되면 서버 원본이 소모되므로 재실행할 수 없습니다. |
| [TTS ASS 자막 다운로드](features/tts-jobs-subtitles/README.md) | `app.apick/tts-jobs-subtitles` | 1 | 완료된 TTS의 발화 타이밍 ASS 자막을 base64로 한 번 내려받습니다. 호출이 시작되면 자막 원본이 소모되므로 재실행할 수 없습니다. |
| [음성 변조](features/voice-change/README.md) | `app.apick/voice-change` | 1 | 동영상 또는 오디오 파일의 음성을 저음 또는 고음으로 변조합니다. MP3, WAV 등 오디오와 MP4, MOV 등 동영상 포맷을 지원하며, 변조된 파일을 반환합니다. |
| [얼굴 모자이크 처리](features/face-blur/README.md) | `app.apick/face-blur` | 1 | 이미지 파일에서 얼굴을 인식해 해당 영역을 모자이크 처리한 이미지(JPEG)를 반환합니다. PNG, JPEG 등 일반 이미지 포맷을 지원합니다. |
| [PDF 파일 DOCX 변환](features/pdf-to-docx/README.md) | `app.apick/pdf-to-docx` | 1 | Convert a PDF file to a DOCX (Word) file. PDF 파일을 DOCX 파일로 변환해 반환합니다. PDF 형식의 파일만 허용됩니다. |
| [PDF 파일 이미지 변환](features/pdf-to-image/README.md) | `app.apick/pdf-to-image` | 1 | Convert each page of a PDF file to PNG images, returned as a ZIP archive. PDF 파일의 각 페이지를 PNG 이미지로 변환하고 ZIP 파일로 묶어 반환합니다. PDF 형식의 파일만 허용됩니다. |
| [PDF 파일 합치기](features/pdf-merge/README.md) | `app.apick/pdf-merge` | 1 | 두 개의 PDF 파일을 순서대로 하나의 PDF 파일로 합쳐 반환합니다. PDF 형식의 파일만 허용됩니다. |
| [HTML PDF 변환](features/html-to-pdf/README.md) | `app.apick/html-to-pdf` | 1 | Render HTML code into a PDF file. HTML 코드를 렌더링해 PDF 파일로 변환합니다. HTML 문자열을 입력하면 변환된 PDF 파일을 반환합니다. |
| [DOCX 파일을 PDF 파일로 변환](features/docx-to-pdf/README.md) | `app.apick/docx-to-pdf` | 1 | Convert a DOCX (Word) file to a PDF file. DOCX 파일을 PDF 파일로 변환해 반환합니다. DOCX 형식의 파일만 허용됩니다. |
| [JSON 데이터 EXCEL 파일 변환](features/json-to-excel/README.md) | `app.apick/json-to-excel` | 1 | Convert JSON data into an Excel (XLSX) file. JSON 데이터를 EXCEL(XLSX) 파일로 변환해 반환합니다. data_list 는 객체 배열([{"컬럼":"값", ...}, ...]) 또는 2차원 배열([[...], ...]) 형식을 지원합니다. |
| [base64 이미지 변환](features/base64-to-image/README.md) | `app.apick/base64-to-image` | 1 | Decode a base64-encoded image string back into an image file. base64 로 인코딩된 이미지 문자열을 원본 이미지 파일로 디코딩해 반환합니다. "data:image/타입;base64," 접두어가 붙은 문자열도 허용됩니다. |
| [비가시성 워터마크 삽입](features/set-watermark/README.md) | `app.apick/set-watermark` | 1 | 원본 이미지에 보이지 않는 워터마크 코드를 삽입한 PNG 이미지를 반환합니다. 이미지가 일부 변형되어도 높은 확률로 워터마크를 확인할 수 있습니다. PNG, JPEG 등 일반 이미지 포맷을 지원합니다. |
| [비가시성 워터마크 조회](features/get-watermark/README.md) | `app.apick/get-watermark` | 1 | 이미지에 삽입된 비가시성 워터마크 코드를 조회해 JSON 으로 반환합니다. 이미지가 일부 변형되어도 높은 확률로 워터마크를 확인할 수 있습니다. PNG, JPEG 등 일반 이미지 포맷을 지원합니다. |
| [PDF 워터마크 삽입](features/draw-watermark-pdf/README.md) | `app.apick/draw-watermark-pdf` | 1 | Draw a visible text watermark across every page of a PDF file. PDF 파일 전체 페이지에 텍스트 워터마크를 삽입한 PDF 를 반환합니다. 글자 크기·색상·투명도·각도·밀집도·적용 영역을 조절할 수 있으며, PDF 형식의 파일만 허용됩니다. |
| [Image 워터마크 삽입](features/draw-watermark-image/README.md) | `app.apick/draw-watermark-image` | 1 | 이미지 파일에 텍스트 워터마크를 삽입한 PNG 이미지를 반환합니다. 글자 크기·색상·투명도·밀집도를 조절할 수 있으며, PNG, JPEG 등 일반 이미지 포맷을 지원합니다. |
| [서식 자동작성](features/form-document/README.md) | `app.apick/form-document` | 1 | 자유 문장 또는 정형 필드로 계약서·증명서·신고서 등 200종 서식을 만들어 파일로 돌려줍니다. form 에 서식 키(예: labor_contract_standard), text 에 자유 문장, data 에 정형 필드(이름·전화·주소·금액·날짜 등)를 넣습니다. data 가 text 보다 우선하며, 입력하지 않은 항목은 오류가 아니라 빈칸으로 출력됩니다. signature_image·stamp_image 로 서명·도장 그림을 서명란에 넣을 수 있습니다. 서식 키·필드 정의는 /rest/form_list·/rest/form_fields(무료)에서 확인할 수 있습니다. 실제 통용 양식을 확인 중인 준비중 서식(form_list 의 available=false)은 만들지 않고 FORM_PREPARING... |
| [서식 목록](features/form-list/README.md) | `app.apick/form-list` | 1 | 서식 자동작성에서 만들 수 있는 200종 서식의 키·이름·분류·필드 수와 제공 상태(status: 서비스·준비중, available)를 돌려줍니다. available=false 인 준비중 서식은 form_document 가 FORM_PREPARING 으로 거절하고(무과금), form_bundle 은 ZIP 의 _index.txt 에 실패로 적습니다. 문서를 만들기 전에 form 키를 고를 때 씁니다. category 로 분류를, keyword 로 이름·용도를 좁힐 수 있습니다. |
| [서식 필드 정의](features/form-fields/README.md) | `app.apick/form-fields` | 1 | 서식 1종의 입력 항목과 필수 여부·형식·예시 값을 돌려줍니다. form_document 의 data 에 넣을 키를 확인할 때 씁니다. |
| [서식 인식 미리보기](features/form-preview/README.md) | `app.apick/form-preview` | 1 | 자유 문장과 정형 필드를 서식에 맞춰 해석한 결과, 비어 있는 필수 항목, 잘못된 형식을 파일 생성 없이 돌려줍니다. 값을 고친 뒤 form_document 로 문서를 만듭니다. |
| [서식 묶음 ZIP](features/form-bundle/README.md) | `app.apick/form-bundle` | 1 | 서식 여러 건을 한 번에 만들어 ZIP 하나로 받습니다. forms 배열의 각 항목은 form_document 와 같은 입력(form·text·data·format·signature_image·stamp_image)을 쓰며, 성공한 건만 합계 과금하고 실패 사유는 ZIP 안 _index.txt 에 남깁니다. |
| [서식 AI 채우기](features/form-ai-fill/README.md) | `app.apick/form-ai-fill` | 1 | 상황을 문장으로 적으면 서식 항목에 맞는 값을 골라 채우고, 경위·사유 같은 서술 항목은 적은 사실만으로 문장을 다듬어 돌려줍니다. 글에 없는 이름·번호·금액·날짜는 만들지 않고 빈칸으로 남깁니다. 결과 values 를 form_document 의 data 로 넘기면 문서가 만들어집니다. 요청당 20P, 처리하지 못하면 차감하지 않습니다. |
| [문서 만들기](features/document-create/README.md) | `app.apick/document-create` | 1 | 빈 문서 또는 양식으로 새 문서를 만들고 문서함에 저장합니다. 무료. |
| [내 문서 목록](features/document-list/README.md) | `app.apick/document-list` | 1 | 보관 중인 내 문서 목록과 보관기한을 확인합니다. 무료. |
| [내 문서 열기](features/document-get/README.md) | `app.apick/document-get` | 1 | 저장한 문서의 제목·본문·버전을 확인합니다. 무료. |
| [문서 수정](features/document-update/README.md) | `app.apick/document-update` | 1 | 편집한 문서를 저장합니다. 다른 곳에서 수정되었다면 충돌을 알려 줍니다. 무료. |
| [문서 삭제](features/document-delete/README.md) | `app.apick/document-delete` | 1 | 내 문서와 다운로드 파일을 삭제합니다. 삭제한 문서는 복구할 수 없습니다. 무료. |
| [AI 문서 작성](features/document-ai-write/README.md) | `app.apick/document-ai-write` | 1 | 에이픽에이전트로 문서 초안·양식 채우기·선택 문장 수정을 제안받습니다. 성공한 요청당 20P. |
| [문서 다운로드 견적](features/document-quote/README.md) | `app.apick/document-quote` | 1 | 현재 내용의 DOCX 다운로드 가격과 무료 재다운로드 여부를 확인합니다. 무료. |
| [문서 DOCX 다운로드](features/document-download/README.md) | `app.apick/document-download` | 1 | 편집한 문서를 DOCX로 받습니다. 같은 문서의 구매한 내용은 보관기간 내 재다운로드가 무료입니다. 최초 100P, 같은 내용 재다운로드 무료. |
| [문서 AI 이용 기준](features/document-quota/README.md) | `app.apick/document-quota` | 1 | 웹 무료 체험과 공개 API의 AI 이용 기준을 확인합니다. 무료. |
| [서식·판본 불러오기](features/document-template/README.md) | `app.apick/document-template` | 1 | 서식과 선택한 판본의 편집 문서를 불러옵니다. 무료. |
| [핵심 문서 작성 기준](features/document-templates/README.md) | `app.apick/document-templates` | 1 | 핵심 서식의 목적·말투·필수 항목·작성 기준을 검색합니다. 무료. |
| [문서 작성 보조](features/document-assist/README.md) | `app.apick/document-assist` | 1 | 입력 근거에 따른 항목 채우기·선택 문장 수정·서식 추천을 제안받습니다. 성공한 요청당 20P. |
| [문서 검토](features/document-review/README.md) | `app.apick/document-review` | 1 | 문서의 입력 오류와 확인할 문장을 검토합니다. 외부 사실을 검증했다고 보장하지 않습니다. 성공한 요청당 20P. |
| [문서 첨부 목록](features/document-attachment-list/README.md) | `app.apick/document-attachment-list` | 1 | 내 문서의 첨부 목록을 확인합니다. 무료. |
| [문서 첨부 추가](features/document-attachment-add/README.md) | `app.apick/document-attachment-add` | 1 | 내 문서에 파일을 추가합니다. 문서당 5개, 파일당 10MB입니다. 무료. |
| [문서 첨부 삭제](features/document-attachment-remove/README.md) | `app.apick/document-attachment-remove` | 1 | 내 문서의 지정 첨부를 삭제합니다. 무료. |
| [문서·첨부 ZIP 다운로드](features/document-download-bundle/README.md) | `app.apick/document-download-bundle` | 1 | DOCX와 첨부를 ZIP으로 받습니다. 기존 문서 구매 권리를 사용합니다. 최초 100P, 같은 내용 재다운로드 무료. |
| [문서 PDF 다운로드](features/document-download-pdf/README.md) | `app.apick/document-download-pdf` | 1 | 현재 문서를 PDF로 받습니다. 기존 문서 구매 권리를 사용합니다. 최초 100P, 같은 내용 재다운로드 무료. |
| [문서 작성 단계 견적](features/document-workflow-quote/README.md) | `app.apick/document-workflow-quote` | 1 | 문서 분석 한 단계의 총 견적을 확인합니다. 추가 단계와 다운로드는 별도입니다. 무료. |
| [대화 문서 작성 시작](features/document-workflow-start/README.md) | `app.apick/document-workflow-start` | 1 | 최대 포인트 한도 내에서 문서 분석 작업을 접수합니다. 작업 ID로 결과를 조회합니다. 견적 승인 후 작성 20P · 첨부 대조 파일당 20P. |
| [문서 작성 상태](features/document-workflow-get/README.md) | `app.apick/document-workflow-get` | 1 | 내 문서 작업의 상태·확인 질문·초안·검증 결과를 조회합니다. 무료. |
| [문서 작성 추가 답변](features/document-workflow-answer/README.md) | `app.apick/document-workflow-answer` | 1 | 확인 질문에 답변하여 다음 단계를 접수합니다. 새 견적과 최대 포인트가 필요합니다. 견적 승인 후 작성 20P. |
| [문서 초안 저장](features/document-workflow-apply/README.md) | `app.apick/document-workflow-apply` | 1 | 작업에서 제안한 초안을 내 문서함에 저장합니다. 무료. |
| [문서 작성 취소](features/document-workflow-cancel/README.md) | `app.apick/document-workflow-cancel` | 1 | 미완료 작업을 취소하고 예약 포인트를 반환합니다. 무료. |
| [문서 자료·규칙 검증](features/document-verify/README.md) | `app.apick/document-verify` | 1 | 저장된 문서를 입력 근거 및 필수 항목·계산 규칙과 대조합니다. 확인 불가를 구분합니다. 무료. |
| [문서 완성본 확정](features/document-finalize/README.md) | `app.apick/document-finalize` | 1 | 현재 버전의 검증에서 차단 항목이 없을 때만 완성본으로 확정합니다. 무료. |
| [이미지 유사도 비교](features/image-similarity/README.md) | `app.apick/image-similarity` | 1 | 기준 이미지와 비교 대상 이미지의 유사도를 분석해 점수를 반환합니다. 원본 검증, 중복 이미지 탐지 등에 사용합니다. |
| [동영상 MP3 추출](features/video-to-mp3/README.md) | `app.apick/video-to-mp3` | 1 | 동영상 파일에서 오디오를 추출해 MP3 파일로 반환합니다. |
| [동영상 미리보기 이미지 추출](features/extract-video-thumbnail/README.md) | `app.apick/extract-video-thumbnail` | 1 | 동영상에서 일정 구간마다 미리보기 이미지를 추출해 ZIP 파일로 반환합니다. |
| [워드클라우드 생성](features/word-cloud/README.md) | `app.apick/word-cloud` | 1 | 입력 텍스트를 구성하는 단어의 중요도(빈도수)에 따라 서로 다른 크기의 단어로 이루어진 워드클라우드 이미지(JPEG)를 생성해 반환합니다. |
| [이미지 얼굴 인식](features/face-detection/README.md) | `app.apick/face-detection` | 1 | 이미지 파일에서 얼굴을 인식해 해당 좌표를 반환합니다. use_feature=1 입력 시 얼굴 특징 정보를 함께 반환합니다. |
| [얼굴 유사도 비교](features/face-similarity/README.md) | `app.apick/face-similarity` | 1 | 기준 사진과 비교 사진의 대표 얼굴이 같은 사람인지 0~1 점수와 판정(is_match)으로 알려줍니다. 신분증 사진과 셀피 대조에 씁니다. |
| [LLM 모델 카탈로그](features/llm-models/README.md) | `app.apick/llm-models` | 1 | 텍스트 생성 모델 카탈로그를 반환합니다. 각 모델의 1M 토큰당 input/output 단가(포인트), 계열·크기·멀티모달 여부·태그·추천 용도(use_cases)·max_context 를 한 응답에 포함합니다. llm_chat Tool의 model 입력값을 찾을 때 사용합니다. 무료입니다. |
| [LLM 채팅](features/llm-chat/README.md) | `app.apick/llm-chat` | 1 | 선택한 LLM 모델에 대화를 보내고 assistant 응답을 받습니다. 서버는 대화 히스토리를 보관하지 않는 stateless 방식 — 매 호출마다 전체 히스토리를 messages 로 전송하고, 응답의 compacted_messages 를 다음 턴의 messages 로 그대로 재사용합니다. 사용 가능한 모델은 llm_models Tool로 조회합니다. 한 요청 안에서 쓰인 토큰 사용량(긴 대화의 이전 내용을 정리하는 처리 포함)에 비례해 포인트가 차감됩니다. |
| [텍스트 요약 AI](features/text-summary/README.md) | `app.apick/text-summary` | 1 | 입력 텍스트(최대 10만 자)의 핵심 내용을 간결하고 정확하게 요약합니다. 모델·파라미터는 서버가 고정하며 빠른 응답에 최적화되어 있습니다. 요청당 기본 100포인트이며, 사용량 금액(모델별 단가 기준)이 더 크면 그 금액이 차감됩니다. |
| [텍스트 다듬기 AI](features/text-polish/README.md) | `app.apick/text-polish` | 1 | 입력 텍스트(최대 10만 자)의 문법 오류, 맞춤법·오타, 어색한 표현, 문장 순서를 의미를 유지한 채 자연스럽게 다듬습니다. 모델·파라미터는 서버가 고정하며 빠른 응답에 최적화되어 있습니다. 요청당 기본 100포인트이며, 사용량 금액(모델별 단가 기준)이 더 크면 그 금액이 차감됩니다. |
| [이미지 한 장 생성](features/image-generate/README.md) | `app.apick/image-generate` | 1 | 텍스트만 사용하거나 참고 이미지와 텍스트를 함께 사용해 이미지 한 장을 생성합니다. 요금은 품질별 장당 고정가(기본 40P·고급 350P·최고급 1,400P)이며, 같은 요청을 다시 보내도 매번 새로 생성하고 과금합니다. |
| [이미지 한 장 편집](features/image-edit/README.md) | `app.apick/image-edit` | 1 | 원본 이미지와 편집 지시로 이미지 한 장을 편집합니다. 요금은 품질별 장당 고정가(기본 40P·고급 350P·최고급 1,400P)이며, 같은 요청을 다시 보내도 매번 새로 편집하고 과금합니다. |
| [이미지 대량 작업 생성](features/image-batch-create/README.md) | `app.apick/image-batch-create` | 1 | 이미지 1~50장의 비동기 생성 또는 편집 작업을 접수합니다. 요금은 품질별 장당 고정가(기본 40P·고급 350P·최고급 1,400P)이며 장수만큼 선차감하고 실패한 장은 환급합니다. 같은 요청도 매번 새 작업으로 접수하며, 접수 후에는 취소할 수 없습니다. |
| [이미지 대량 작업 상태](features/image-batch-status/README.md) | `app.apick/image-batch-status` | 1 | 대량 이미지 작업의 진행 상태, 선차감·환급·현재 차감 포인트를 조회합니다. |
| [이미지 대량 작업 결과](features/image-batch-result/README.md) | `app.apick/image-batch-result` | 1 | 완료된 대량 작업 결과 중 지정한 한 장을 이미지 콘텐츠로 반환합니다. |
| [Seedance 영상 작업 접수](features/seedance-jobs-create/README.md) | `app.apick/seedance-jobs-create` | 1 | Submit an asynchronous Seedance video generation job. Select version and tier; supported modes, durations and prices depend on the selected version. Seedance 영상 생성 작업을 비동기로 접수합니다. text/image/reference 세 가지 mode를 지원하며, seedance_jobs_status Tool로 상태를 조회하고 완료되면 응답의 result_url(REST 다운로드 주소, 7일 이내 유효)로 다운로드합니다. 접수 시 duration × 초당 포인트(해상도별로 다름, resolution 참고)가 예약 차감되고 완료 시 확정, 실패·시간 초과 시 전액 환불됩니다. |
| [Seedance 영상 작업 상태](features/seedance-jobs-status/README.md) | `app.apick/seedance-jobs-status` | 1 | Check the status of a Seedance video generation job submitted via seedance_jobs_create. Seedance 영상 작업의 진행 상태를 조회합니다. 완료되면 응답의 result_url(REST 다운로드 주소)로 안내하며, 결과는 완료 후 7일간 유효합니다. 무료입니다. |
| [Veo 영상 작업 접수](features/veo-jobs-create/README.md) | `app.apick/veo-jobs-create` | 1 | Submit an asynchronous Veo video generation job. Select version and tier; supported modes, durations and prices depend on the selected version. Veo 영상 생성 작업을 비동기로 접수합니다. text/image/reference 세 가지 mode를 지원하며, veo_jobs_status Tool로 상태를 조회하고 완료되면 응답의 result_url(REST 다운로드 주소, 7일 이내 유효)로 다운로드합니다. 접수 시 duration × 초당 900포인트가 예약 차감되고 완료 시 확정, 실패·시간 초과 시 전액 환불됩니다. |
| [Veo 영상 작업 상태](features/veo-jobs-status/README.md) | `app.apick/veo-jobs-status` | 1 | Check the status of a Veo video generation job submitted via veo_jobs_create. Veo 영상 작업의 진행 상태를 조회합니다. 완료되면 응답의 result_url(REST 다운로드 주소)로 안내하며, 결과는 완료 후 7일간 유효합니다. 무료입니다. |
| [Kling 영상 작업 접수](features/kling-jobs-create/README.md) | `app.apick/kling-jobs-create` | 1 | Submit an asynchronous Kling video generation job. Select version and tier; supported modes, durations and prices depend on the selected version. Kling 영상 생성 작업을 비동기로 접수합니다. text/image/reference 세 가지 mode를 지원하며, kling_jobs_status Tool로 상태를 조회하고 완료되면 응답의 result_url(REST 다운로드 주소, 7일 이내 유효)로 다운로드합니다. 접수 시 duration × 초당 410포인트가 예약 차감되고 완료 시 확정, 실패·시간 초과 시 전액 환불됩니다. |
| [Kling 영상 작업 상태](features/kling-jobs-status/README.md) | `app.apick/kling-jobs-status` | 1 | Check the status of a Kling video generation job submitted via kling_jobs_create. Kling 영상 작업의 진행 상태를 조회합니다. 완료되면 응답의 result_url(REST 다운로드 주소)로 안내하며, 결과는 완료 후 7일간 유효합니다. 무료입니다. |
| [Gemini 영상 작업 접수](features/gemini-jobs-create/README.md) | `app.apick/gemini-jobs-create` | 1 | Submit an asynchronous Gemini video generation job. Select version and tier; supported modes, durations and prices depend on the selected version. Gemini 영상 생성 작업을 비동기로 접수합니다. text/image/reference 세 가지 mode를 지원하며, gemini_jobs_status Tool로 상태를 조회하고 완료되면 응답의 result_url(REST 다운로드 주소, 7일 이내 유효)로 다운로드합니다. 접수 시 duration × 초당 570포인트가 예약 차감되고 완료 시 확정, 실패·시간 초과 시 전액 환불됩니다. |
| [Gemini 영상 작업 상태](features/gemini-jobs-status/README.md) | `app.apick/gemini-jobs-status` | 1 | Check the status of a Gemini video generation job submitted via gemini_jobs_create. Gemini 영상 작업의 진행 상태를 조회합니다. 완료되면 응답의 result_url(REST 다운로드 주소)로 안내하며, 결과는 완료 후 7일간 유효합니다. 무료입니다. |

## Privacy / 개인정보

서버는 에이픽이 운영하며 이 저장소에는 서버 코드가 없습니다. 인증키는 요청 헤더로만 전달됩니다. 개인정보 처리방침: https://apick.app/personal_policy

## License

MIT — see [LICENSE](LICENSE).
