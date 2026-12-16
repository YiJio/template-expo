// dropdown built on the bottom sheet, the usual mobile pattern
// packages
import { Ionicons } from '@expo/vector-icons';
import { useRef } from 'react';
import { Pressable, Text, View } from 'react-native';
// components
import { Sheet, type SheetRef } from '../sheet/sheet';
// hooks
import { useTheme } from '@/hooks/use-theme';
// styles
import { styles } from './styles';

interface DropdownProps<T extends string> {
	label: string;
	options: readonly T[];
	value: T | null;
	onChange: (value: T) => void;
}

export function Dropdown<T extends string>({ label, options, value, onChange }: DropdownProps<T>) {
	const theme = useTheme();
	const sheetRef = useRef<SheetRef>(null);

	return (
		<View style={styles.field}>
			<Text style={{ color: theme.textSecondary }}>{label}</Text>
			<Pressable accessibilityRole='button' accessibilityLabel={label} style={[styles.control, { borderColor: theme.border }]} onPress={() => sheetRef.current?.present()}>
				<Text style={[styles.text, { color: value ? theme.text : theme.textSecondary }]}>{value ?? 'Choose'}</Text>
				<Ionicons name='chevron-down' size={20} color={theme.textSecondary} />
			</Pressable>
			<Sheet ref={sheetRef}>
				{options.map((option) => (
					<Pressable
						key={option}
						accessibilityRole='button'
						style={styles.option}
						onPress={() => {
							onChange(option);
							sheetRef.current?.dismiss();
						}}
					>
						<Text style={[styles.text, { color: theme.text }]}>{option}</Text>
						{option === value && <Ionicons name='checkmark' size={20} color={theme.brand} />}
					</Pressable>
				))}
			</Sheet>
		</View>
	);
}
