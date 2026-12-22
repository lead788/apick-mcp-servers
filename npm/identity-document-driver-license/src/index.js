#!/usr/bin/env node
// apick-mcp-identity-document-driver-license - APICK MCP server "identity-document-driver-license" over stdio.
// Environment: APICK_API_KEY (optional for tools/list), APICK_MCP_URL (default https://apick.app/mcp).

import { createBridge } from './bridge.js';

const SERVER = "identity-document-driver-license";

async function main() {
	if (process.argv.includes('--help') || process.argv.includes('-h')) {
		process.stdout.write('apick-mcp-' + SERVER + ' - APICK MCP server "' + SERVER + '" over stdio\n  APICK_API_KEY  your key from https://apick.app (1,000 free points on sign-up)\n');
		return;
	}
	const bridge = createBridge({ server: SERVER, apiKey: process.env.APICK_API_KEY, endpoint: process.env.APICK_MCP_URL });
	if (!process.env.APICK_API_KEY) {
		process.stderr.write('apick-mcp-' + SERVER + ': no APICK_API_KEY set - tool discovery works, tool calls will ask you to sign in at https://apick.app\n');
	}
	// The client may close the pipe first; that is a normal end, not a crash.
	process.stdout.on('error', (err) => {
		if (err.code !== 'EPIPE') process.stderr.write('apick-mcp: ' + err.message + '\n');
		process.exit(err.code === 'EPIPE' ? 0 : 1);
	});

	await bridge.attach(process.stdin);
}

main().catch((err) => {
	process.stderr.write('apick-mcp-' + SERVER + ': ' + err.message + '\n');
	process.exitCode = 1;
});
