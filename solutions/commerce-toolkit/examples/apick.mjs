// APICK Commerce Toolkit — 서버 쪽 연동 예제 (Node.js 18+, 의존성 없음)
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

// 송장번호로 배송 조회
export async function trackOrder({ trackingNumber }) {
	const result = {};
	result.parcel_tracking_auto = await apick("/rest/parcel_tracking_auto", { trackingNumber: trackingNumber });
	return result;
}

// 입점 심사: 발행 가능 사업자와 정산 계좌 확인
export async function approveSeller({ bizNo, bankCode, accountNum, holderName }) {
	const result = {};
	result.biz_invoice_ready = await apick("/rest/biz_invoice_ready", { bizno: bizNo });
	result.account_holder_match = await apick("/rest/account_holder_match", { bank_code: bankCode, account_num: accountNum, holder_name: holderName });
	return result;
}

if (process.argv[1] && process.argv[1].endsWith('apick.mjs')) {
	console.log("송장번호로 배송 조회", await trackOrder({ trackingNumber: "000000000000" }));
	console.log("입점 심사: 발행 가능 사업자와 정산 계좌 확인", await approveSeller({ bizNo: "1234567890", bankCode: "004", accountNum: "00000000000000", holderName: "홍길동" }));
}
