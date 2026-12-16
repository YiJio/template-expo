// packages
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert } from 'react-native';
// components
import { Button, Screen, TextField } from '@/components';
// services
import { itemsService } from '@/services';

export default function ItemScreen() {
	const { id } = useLocalSearchParams<{ id: string }>();
	// states
	const [title, setTitle] = useState('');
	const [description, setDescription] = useState('');

	useEffect(() => {
		itemsService.get(id)
			.then((item) => {
				setTitle(item?.title ?? '');
				setDescription(item?.description ?? '');
			})
			.catch((error: Error) => Alert.alert('Something went wrong', error.message));
	}, [id]);

	const save = async () => {
		if (!title.trim()) return;
		try {
			await itemsService.update(id, { title: title.trim(), description });
			router.back();
		} catch (error) {
			Alert.alert('Something went wrong', (error as Error).message);
		}
	};

	return (
		<Screen>
			<TextField label='Title' value={title} onChangeText={setTitle} />
			<TextField label='Description' value={description} onChangeText={setDescription} multiline />
			<Button title='Save' onPress={save} />
		</Screen>
	);
}
