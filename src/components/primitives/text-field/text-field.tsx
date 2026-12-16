// packages
import { BottomSheetTextInput } from '@gorhom/bottom-sheet';
import { Text, TextInput, View, type TextInputProps } from 'react-native';
// hooks
import { useTheme } from '@/hooks/use-theme';
// styles
import { styles } from './styles';

// set `inSheet` inside a bottom sheet, so the sheet moves up with the keyboard
export const TextField = ({ label, inSheet = false, ...props }: TextInputProps & { label: string; inSheet?: boolean }) => {
	const theme = useTheme();
	const Input = (inSheet ? BottomSheetTextInput : TextInput) as typeof TextInput;

	return (
		<View style={styles.field}>
			<Text style={{ color: theme.textSecondary }}>{label}</Text>
			<Input
				accessibilityLabel={label}
				placeholderTextColor={theme.textSecondary}
				style={[styles.input, { color: theme.text, borderColor: theme.border }]}
				{...props}
			/>
		</View>
	);
};
