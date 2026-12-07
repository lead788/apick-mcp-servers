# APICK MCP Servers — one server per feature

**APICK** (https://apick.app) is a Korean data and AI API platform. This repository publishes **93 focused MCP servers** (45 by feature + 48 for top-selling single products), so an agent connects only to what it needs. Each feature also ships as an Agent Skill (`SKILL.md`) and a Claude Code plugin.

에이픽(APICK)의 265개 도구를 **기능별 45개 + 인기 상품별 48개 MCP 서버**로 나눠 공개합니다. 사업자조회·신분증 진위확인·OCR·택배조회·등기·부동산·차량·세무·TTS·영상 생성까지, 필요한 기능 하나만 연결하세요.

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
| [상가·오피스텔 기준시가](features/std-price-commercial/README.md) | `app.apick/std-price-commercial` | 1 | 주소(지번·도로명) 또는 법정동코드+번지로 기준시가(㎡당 고시가격)·전용면적·호별 기준시가·고시일자를 조회합니다. unit_no(호실 번호)를 함께 보내면 해당 호실만, 없으면 최대 50건 목록을 돌려주며, 고시되지 않은 지역은 count 0으로 응답합니다. |
| [eKYC 본인확인](features/kyc-verify/README.md) | `app.apick/kyc-verify` | 1 | 신분증 사진과 좌우로 고개를 돌린 짧은 촬영 영상(또는 사진)으로 신분증 위조·화면 캡처, 실제 사람의 움직임, 신분증 얼굴과의 일치를 한 번에 판정합니다. 촬영 세션(/rest/kyc_session) 서명이 필요합니다. |
| [유튜브 썸네일 다운로드](features/youtube-thumbnail/README.md) | `app.apick/youtube-thumbnail` | 1 | 유튜브 공개 영상의 가장 큰 썸네일 이미지를 JPG 파일로 내려받습니다. |
| [유튜브 검색](features/youtube-search/README.md) | `app.apick/youtube-search` | 1 | 키워드로 유튜브 영상·쇼츠·채널·재생목록을 검색합니다. |
| [차량 적용부품 조회](features/vehicle-parts/README.md) | `app.apick/vehicle-parts` | 1 | 제조사·차명·연식(선택)으로 그 차량에 적용되는 부품 목록을 조회합니다. 부품 분류(휠·전조등·후미등·브레이크·필터·엔진·구동·현가·조향·차체·외장)로 좁힐 수 있고, 응답에 품번·부품명·제조사와 기준 시점 참고가(최소·최대·판매처 수)가 담깁니다. 품번을 vehicle_part 에 넣으면 같은 부품의 적용 차량을 확인할 수 있습니다. 결과가 0건이면... |
| [부품 품번 조회](features/vehicle-part/README.md) | `app.apick/vehicle-part` | 1 | 품번으로 부품정보(분류·부품명·제조사·참고가·판매처)와 그 부품이 맞는 적용 차량 목록(최대 200건)을 조회합니다. 하이픈·공백 표기는 자동으로 정리하고, 정확히 같은 품번이 없으면 비슷한 품번 후보를 안내합니다. 찾지 못하면 과금되지 않습니다. |
| [전자세금계산서 발급사실 확인](features/tax-invoice-third-party-check/README.md) | `app.apick/tax-invoice-third-party-check` | 1 | 제3자 발급사실 조회). 공급자 사업자등록번호·공급받는자 등록번호·승인번호·작성일자·공급가액으로 전자세금계산서·전자계산서 발급 사실을 확인합니다. 확인 결과는 verified(true 발급 사실 확인, false 발급 이력 없음)로 응답하며 원문은 돌려주지 않습니다. |

## Privacy / 개인정보

서버는 에이픽이 운영하며 이 저장소에는 서버 코드가 없습니다. 인증키는 요청 헤더로만 전달됩니다. 개인정보 처리방침: https://apick.app/personal_policy

## License

MIT — see [LICENSE](LICENSE).
