// sample CRUD: replace "item" with your resource
// packages
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import Animated, { FadeIn, FadeOut, LinearTransition } from 'react-native-reanimated';
// components
import { Button, Screen, TextField } from '@/components';
// hooks
import { useItems } from '@/hooks/use-items';
import { useTheme } from '@/hooks/use-theme';

export default function ItemsScreen() {
	const theme = useTheme();
	// hooks
	const { items, isLoading, createItem, removeItem } = useItems();
	// states
	const [title, setTitle] = useState('');

	const add = async () => {
		if (!title.trim()) return;
		await createItem({ title: title.trim() });
		setTitle('');
	};

	return (
		<Screen>
			<TextField label='New item' value={title} onChangeText={setTitle} onSubmitEditing={add} />
			<Button title='Add' onPress={add} />
			{isLoading && <ActivityIndicator />}
			{/* for long lists, switch to FlatList */}
			{items.map((item) => (
				<Animated.View key={item.id} entering={FadeIn} exiting={FadeOut} layout={LinearTransition}>
					<View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
						<Pressable style={{ flex: 1, minHeight: 44, justifyContent: 'center' }} onPress={() => router.push({ pathname: '/items/[id]', params: { id: item.id } })}>
							<Text style={{ color: theme.text }}>{item.title}</Text>
						</Pressable>
						<Pressable accessibilityRole='button' accessibilityLabel={`Delete ${item.title}`} hitSlop={12} onPress={() => removeItem(item.id)}>
							<Ionicons name='trash-outline' size={22} color={theme.danger} />
						</Pressable>
					</View>
				</Animated.View>
			))}
		</Screen>
	);
}
