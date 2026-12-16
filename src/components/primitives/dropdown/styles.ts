// packages
import { StyleSheet } from 'react-native';
// constants
import { fontSize, radius, spacing } from '@/constants/theme';

export const styles = StyleSheet.create({
	field: { gap: spacing[1] },
	control: { minHeight: 48, paddingHorizontal: spacing[3], borderWidth: 1, borderRadius: radius.small, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
	option: { minHeight: 48, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
	text: { fontSize: fontSize.body },
});
