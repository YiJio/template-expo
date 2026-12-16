// packages
import { router } from 'expo-router';
import { Text } from 'react-native';
// components
import { Button, Screen } from '@/components';
// hooks
import { useTheme } from '@/hooks/use-theme';

export default function ModalScreen() {
	const theme = useTheme();

	return (
		<Screen>
			<Text style={{ color: theme.text }}>Modal screens slide up from the bottom.</Text>
			<Button title='Close' onPress={() => router.back()} />
		</Screen>
	);
}
