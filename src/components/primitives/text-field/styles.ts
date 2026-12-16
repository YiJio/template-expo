// packages
import { StyleSheet } from 'react-native';
// constants
import { fontSize, radius, spacing } from '@/constants/theme';

export const styles = StyleSheet.create({
	field: { gap: spacing[1] },
	input: { minHeight: 48, paddingHorizontal: spacing[3], borderWidth: 1, borderRadius: radius.small, fontSize: fontSize.body },
});
