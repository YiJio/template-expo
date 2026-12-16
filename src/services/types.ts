// every provider must implement these, so screens never change when you switch
// types
import type { Credentials, Item, ItemInput, User } from '@/types';

export interface AuthService {
	signUp(data: Credentials): Promise<User>;
	signIn(data: Credentials): Promise<User>;
	signOut(): Promise<void>;
	getCurrentUser(): Promise<User | null>;
	/** required by both app stores when an app lets people create accounts */
	deleteAccount(password: string): Promise<void>;
	// binding: several sign-in methods, one account
	signInWithWeChat(code: string): Promise<User>;
	linkWeChat(code: string): Promise<void>;
	linkPassword(data: Credentials): Promise<User>;
}

export interface ItemsService {
	list(): Promise<Item[]>;
	get(id: string): Promise<Item | null>;
	create(data: ItemInput): Promise<Item>;
	update(id: string, data: Partial<ItemInput>): Promise<Item>;
	remove(id: string): Promise<void>;
}
