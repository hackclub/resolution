import { createSign } from 'crypto';
import { requireAdminOrAmbassador } from '$lib/server/auth/guard';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async (event) => {
	await requireAdminOrAmbassador(event); // don't forget to actually check what requireAdminOrAmbassador(event); returns next time

	const toSign = await event.request.text();

	const privateKey = process.env.QZ_PRIVATE_KEY?.replace(/\\n/g, '\n');
	const password = process.env.QZ_PK_PASSWORD;

	if (!privateKey) {
		return new Response('QZ private key not configured', { status: 500 });
	}

	try {
		const sign = createSign('SHA512');
		sign.update(toSign);
		const signature = sign.sign({ key: privateKey, passphrase: password || '' }, 'base64');
		return new Response(signature, {
			headers: { 'Content-Type': 'text/plain' }
		});
	} catch {
		return new Response('Signing failed', { status: 500 });
	}
};
