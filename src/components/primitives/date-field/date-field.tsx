// native date and time pickers: Android opens a dialog, iOS shows an inline control
// packages
import DateTimePicker, { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { Platform, Pressable, Text, View } from 'react-native';
// hooks
import { useTheme } from '@/hooks/use-theme';
// utils
import { DateUtil } from '@/utils/date.util';
// styles
import { styles } from './styles';

interface DateFieldProps {
	label: string;
	mode: 'date' | 'time';
	value: Date;
	onChange: (value: Date) => void;
}

export const DateField = ({ label, mode, value, onChange }: DateFieldProps) => {
	const theme = useTheme();
	const select = (_event: unknown, date: Date) => onChange(date);

	return (
		<View style={styles.field}>
			<Text style={{ color: theme.textSecondary }}>{label}</Text>
			{Platform.OS === 'ios' ? (
				<DateTimePicker mode={mode} value={value} onValueChange={select} style={styles.picker} />
			) : (
				<Pressable
					accessibilityRole='button'
					accessibilityLabel={label}
					style={[styles.control, { borderColor: theme.border }]}
					onPress={() => DateTimePickerAndroid.open({ mode, value, onValueChange: select })}
				>
					<Text style={[styles.text, { color: theme.text }]}>{mode === 'date' ? DateUtil.formatDate(value) : DateUtil.formatTime(value)}</Text>
				</Pressable>
			)}
		</View>
	);
};
