// packages
import { StyleSheet } from 'react-native';
// constants
import { fontSize, radius, spacing } from '@/constants/theme';

export const styles = StyleSheet.create({
	field: { gap: spacing[1] },
	control: { minHeight: 48, paddingHorizontal: spacing[3], borderWidth: 1, borderRadius: radius.small, justifyContent: 'center' },
	picker: { alignSelf: 'flex-start' },
	text: { fontSize: fontSize.body },
});
