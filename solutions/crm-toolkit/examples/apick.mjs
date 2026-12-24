// APICK CRM Toolkit — 서버 쪽 연동 예제 (Node.js 18+, 의존성 없음)
// 기본은 무료 테스트 경로(/test)다. 실제 조회는 APICK_LIVE=1 로 켠다(성공한 호출에 포인트 차감).
//   APICK_API_KEY=... node apick.mjs
const BASE = 'https://apick.app';
const LIVE = process.env.APICK_LIVE === '1';

export async function apick(path, fields) {
	const key = process.env.APICK_API_KEY;
	if (!key) throw new Error('APICK_API_KEY 환경변수가 필요합니다.');
	const response = await fetch(BASE + path + (LIVE ? '' : '/test'), {
		method: 'POST',
		headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
		body: JSON.stringify(fields),
		signal: AbortSignal.timeout(60000)
	});
	const json = await response.json().catch(function () { return null; });
	if (!json || !json.api || json.api.success !== true) {
		const error = new Error((json && json.data && json.data.error) || 'APICK 호출 실패 (HTTP ' + response.status + ')');
		error.code = json && json.data && json.data.error_code;
		throw error;
	}
	return json.data;
}

// 지역·업종 리드 검색
export async function findLeads({ sido, sigungu, industry }) {
	const result = {};
	result.biz_search_region = await apick("/rest/biz_search_region", { sido: sido, sigungu: sigungu, industry: industry });
	return result;
}

// 연락처 저장 전 검사
export async function cleanContact({ email, phone }) {
	const result = {};
	result.check_email_valid = await apick("/rest/check_email_valid", { email: email });
	result.check_phone_valid = await apick("/rest/check_phone_valid", { number: phone });
	return result;
}

if (process.argv[1] && process.argv[1].endsWith('apick.mjs')) {
	console.log("지역·업종 리드 검색", await findLeads({ sido: "서울특별시", sigungu: "강남구", industry: "소프트웨어" }));
	console.log("연락처 저장 전 검사", await cleanContact({ email: "user@example.com", phone: "01000000000" }));
}
