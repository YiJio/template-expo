// packages
import { useState } from 'react';
import { ActivityIndicator, Pressable, Text } from 'react-native';
// hooks
import { useTheme } from '@/hooks/use-theme';
// styles
import { styles } from './styles';

interface ButtonProps {
	title: string;
	onPress: () => void | Promise<unknown>;
	variant?: 'primary' | 'outline' | 'danger';
}

// shows a spinner and blocks double taps while an async press is running
export const Button = ({ title, onPress, variant = 'primary' }: ButtonProps) => {
	const theme = useTheme();
	const [isBusy, setIsBusy] = useState(false);
	const background = variant === 'primary' ? theme.brand : variant === 'danger' ? theme.danger : 'transparent';
	const color = variant === 'outline' ? theme.text : theme.onBrand;

	const handlePress = async () => {
		setIsBusy(true);
		try {
			await onPress();
		} finally {
			setIsBusy(false);
		}
	};

	return (
		<Pressable
			accessibilityRole='button'
			disabled={isBusy}
			onPress={handlePress}
			style={({ pressed }) => [styles.button, { backgroundColor: background, borderColor: variant === 'outline' ? theme.border : background, opacity: pressed || isBusy ? 0.7 : 1 }]}
		>
			{isBusy ? <ActivityIndicator color={color} /> : <Text style={[styles.title, { color }]}>{title}</Text>}
		</Pressable>
	);
};
