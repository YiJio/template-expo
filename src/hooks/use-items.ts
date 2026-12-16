// packages
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Alert } from 'react-native';
// services
import { itemsService } from '@/services';
// types
import type { Item, ItemInput } from '@/types';

export function useItems() {
	const [items, setItems] = useState<Item[]>([]);
	const [isLoading, setIsLoading] = useState(true);

	// show the error instead of throwing into an event handler
	const run = useCallback(async (action: () => Promise<void>) => {
		try {
			await action();
		} catch (error) {
			Alert.alert('Something went wrong', (error as Error).message);
		}
	}, []);

	const reload = useCallback(() => run(async () => setItems(await itemsService.list())).finally(() => setIsLoading(false)), [run]);

	// reload whenever the screen comes back into view, e.g. after editing
	useFocusEffect(useCallback(() => { reload(); }, [reload]));

	const createItem = (data: ItemInput) => run(async () => {
		const item = await itemsService.create(data);
		setItems((list) => [...list, item]);
	});

	const removeItem = (id: string) => run(async () => {
		await itemsService.remove(id);
		setItems((list) => list.filter((item) => item.id !== id));
	});

	return { items, isLoading, createItem, removeItem };
}
