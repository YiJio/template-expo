// types
import type { Item } from '@/types';
import type { ItemsService } from '../types';
// client
import { request } from './client';

export const itemsService: ItemsService = {
	async list() {
		return (await request<{ items: Item[] }>('/items')).items;
	},
	async get(id) {
		return (await request<{ item: Item }>(`/items/${id}`)).item;
	},
	async create(data) {
		return (await request<{ item: Item }>('/items', { method: 'POST', body: data })).item;
	},
	async update(id, data) {
		return (await request<{ item: Item }>(`/items/${id}`, { method: 'PATCH', body: data })).item;
	},
	async remove(id) {
		await request(`/items/${id}`, { method: 'DELETE' });
	},
};
