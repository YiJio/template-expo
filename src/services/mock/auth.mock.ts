// fake auth for building UI. NOT secure: never ship this to a store
// packages
import AsyncStorage from '@react-native-async-storage/async-storage';
// types
import type { User } from '@/types';
import type { AuthService } from '../types';

const KEY = 'mock-user';

const save = async (user: User) => {
	await AsyncStorage.setItem(KEY, JSON.stringify(user));
	return user;
};

export const authService: AuthService = {
	async signUp({ email, username }) {
		return save({ id: 'mock', email, username, displayName: username });
	},
	async signIn({ email }) {
		return save({ id: 'mock', email, username: email.split('@')[0], displayName: email.split('@')[0] });
	},
	async signInWithWeChat() {
		return save({ id: 'mock', email: null, displayName: 'WeChat user' });
	},
	async linkWeChat() {},
	async linkPassword({ email }) {
		return save({ ...(await this.getCurrentUser())!, email });
	},
	async signOut() {
		await AsyncStorage.removeItem(KEY);
	},
	async getCurrentUser() {
		return JSON.parse((await AsyncStorage.getItem(KEY)) || 'null') as User | null;
	},
	async deleteAccount() {
		await AsyncStorage.removeItem('mock-items');
		await AsyncStorage.removeItem(KEY);
	},
};
