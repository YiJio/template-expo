// packages
import AsyncStorage from '@react-native-async-storage/async-storage';
// types
import type { Item } from '@/types';
import type { ItemsService } from '../types';

const KEY = 'mock-items';

const read = async (): Promise<Item[]> => JSON.parse((await AsyncStorage.getItem(KEY)) || '[]');
const save = (items: Item[]) => AsyncStorage.setItem(KEY, JSON.stringify(items));

export const itemsService: ItemsService = {
	list: read,
	async get(id) {
		return (await read()).find((item) => item.id === id) ?? null;
	},
	async create(data) {
		const item = { description: '', ...data, id: Date.now().toString(36) };
		await save([...(await read()), item]);
		return item;
	},
	async update(id, data) {
		await save((await read()).map((item) => (item.id === id ? { ...item, ...data } : item)));
		return (await this.get(id))!;
	},
	async remove(id) {
		await save((await read()).filter((item) => item.id !== id));
	},
};
