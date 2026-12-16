// put all types in here and export them out

export interface User {
	id: string;
	/** null for people who only use WeChat */
	email: string | null;
	username?: string | null;
	displayName?: string | null;
}

export interface Item {
	id: string;
	title: string;
	description: string;
}

export interface ItemInput {
	title: string;
	description?: string;
}

export interface Credentials {
	email: string;
	password: string;
	username?: string;
}
