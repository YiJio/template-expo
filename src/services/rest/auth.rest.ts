// types
import type { User } from '@/types';
import type { AuthService } from '../types';
// client
import { request, RequestError, tokens } from './client';

type Session = { user: User; accessToken: string; refreshToken: string; mfaRequired?: boolean };

const start = async (path: string, body: object) => {
	const session = await request<Session>(path, { method: 'POST', body });
	// add a code screen that posts to /auth/totp/verify if you use two-factor
	if (session.mfaRequired) throw new Error('This account needs a two-factor code.');
	await tokens.save(session);
	return session.user;
};

export const authService: AuthService = {
	signUp: (data) => start('/auth/signup', data),
	signInWithWeChat: (code) => start('/auth/wechat/app', { code }),
	async linkWeChat(code) {
		await request('/auth/wechat/app/link', { method: 'POST', body: { code } });
	},
	async linkPassword({ email, password }) {
		return (await request<{ user: User }>('/auth/password/link', { method: 'POST', body: { email, password } })).user;
	},
	signIn: ({ email, password }) => start('/auth/signin', { email, password }),
	async signOut() {
		const current = await tokens.read();
		await request('/auth/signout', { method: 'POST', body: { refreshToken: current?.refreshToken } }).finally(tokens.clear);
	},
	async getCurrentUser() {
		if (!(await tokens.read())) return null;
		try {
			return (await request<{ user: User }>('/auth/me')).user;
		} catch (error) {
			if (error instanceof RequestError && error.status === 401) return null;
			throw error;
		}
	},
	async deleteAccount(password) {
		await request('/auth/me', { method: 'DELETE', body: { password } });
		await tokens.clear();
	},
};
