// talks to template-node / template-nest. apps have no cookie jar we can rely on,
// so tokens are returned in the body and kept in the device's secure storage
// packages
import * as SecureStore from 'expo-secure-store';

// a phone cannot reach "localhost": use your computer's network IP (Android emulator: 10.0.2.2)
const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:5000/api';

type Tokens = { accessToken: string; refreshToken: string };

export const tokens = {
	async read(): Promise<Tokens | null> {
		return JSON.parse((await SecureStore.getItemAsync('tokens')) || 'null');
	},
	save: ({ accessToken, refreshToken }: Tokens) => SecureStore.setItemAsync('tokens', JSON.stringify({ accessToken, refreshToken })),
	clear: () => SecureStore.deleteItemAsync('tokens'),
};

export class RequestError extends Error {
	constructor(public status: number, message: string) {
		super(message);
	}
}

type Options = { method?: string; body?: unknown };

const send = async (path: string, { method = 'GET', body }: Options = {}) => {
	const current = await tokens.read();
	return fetch(`${API_URL}${path}`, {
		method,
		headers: {
			'x-token-transport': 'body',
			...(body ? { 'Content-Type': 'application/json' } : {}),
			...(current ? { Authorization: `Bearer ${current.accessToken}` } : {}),
		},
		body: body ? JSON.stringify(body) : undefined,
	});
};

let refreshing: Promise<boolean> | null = null;

const refresh = async () => {
	const current = await tokens.read();
	if (!current) return false;
	const response = await send('/auth/refresh', { method: 'POST', body: { refreshToken: current.refreshToken } });
	if (response.ok) await tokens.save(await response.json());
	else await tokens.clear();
	return response.ok;
};

export async function request<T>(path: string, options?: Options): Promise<T> {
	let response = await send(path, options);

	// access token expired: refresh once (shared by parallel requests), then retry
	if (response.status === 401 && !path.startsWith('/auth/sign')) {
		refreshing ??= refresh().finally(() => { refreshing = null; });
		if (await refreshing) response = await send(path, options);
	}

	const data = await response.json().catch(() => ({}));
	if (!response.ok) throw new RequestError(response.status, data.error || 'Request failed.');
	return data as T;
}
