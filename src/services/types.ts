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
}

export interface ItemsService {
	list(): Promise<Item[]>;
	get(id: string): Promise<Item | null>;
	create(data: ItemInput): Promise<Item>;
	update(id: string, data: Partial<ItemInput>): Promise<Item>;
	remove(id: string): Promise<void>;
}
