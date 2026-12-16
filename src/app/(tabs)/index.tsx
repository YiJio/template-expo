// a showcase of the UI pieces: replace with your home screen
// packages
import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { Text } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
// components
import { Button, DateField, Dropdown, Screen, Sheet, type SheetRef } from '@/components';
// hooks
import { useTheme } from '@/hooks/use-theme';

const CATEGORIES = ['Work', 'Personal', 'Errands'] as const;

export default function HomeScreen() {
	const theme = useTheme();
	const sheetRef = useRef<SheetRef>(null);
	// states
	const [category, setCategory] = useState<(typeof CATEGORIES)[number] | null>(null);
	const [date, setDate] = useState(() => new Date());

	return (
		<Screen>
			<Animated.View entering={FadeInDown}>
				<Dropdown label='Category' options={CATEGORIES} value={category} onChange={setCategory} />
			</Animated.View>
			<DateField label='Date' mode='date' value={date} onChange={setDate} />
			<DateField label='Time' mode='time' value={date} onChange={setDate} />
			<Button title='Open bottom sheet' onPress={() => sheetRef.current?.present()} />
			<Button title='Open modal screen' variant='outline' onPress={() => router.push('/modal')} />
			<Sheet ref={sheetRef}>
				<Text style={{ color: theme.text }}>Put anything in here. Swipe down to close.</Text>
				<Button title='Close' onPress={() => sheetRef.current?.dismiss()} />
			</Sheet>
		</Screen>
	);
}
