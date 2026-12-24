// APICK ERP Toolkit — 서버 쪽 연동 예제 (Node.js 18+, 의존성 없음)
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

// 거래처 등록: 사업자 상태 조회 후 대표자 대조
export async function registerVendor({ bizNo, ceoName }) {
	const result = {};
	result.biz_detail = await apick("/rest/biz_detail", { biz_no: bizNo });
	result.biz_ceo_match = await apick("/rest/biz_ceo_match", { bizno: bizNo, ceo_name: ceoName });
	return result;
}

// 지급 전 점검: 예금주 대조
export async function checkBeforePayment({ bankCode, accountNum, holderName }) {
	const result = {};
	result.account_holder_match = await apick("/rest/account_holder_match", { bank_code: bankCode, account_num: accountNum, holder_name: holderName });
	return result;
}

if (process.argv[1] && process.argv[1].endsWith('apick.mjs')) {
	console.log("거래처 등록: 사업자 상태 조회 후 대표자 대조", await registerVendor({ bizNo: "1234567890", ceoName: "홍길동" }));
	console.log("지급 전 점검: 예금주 대조", await checkBeforePayment({ bankCode: "004", accountNum: "00000000000000", holderName: "홍길동" }));
}
