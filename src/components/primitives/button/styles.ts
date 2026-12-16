// packages
import { StyleSheet } from 'react-native';
// constants
import { fontSize, radius, spacing } from '@/constants/theme';

export const styles = StyleSheet.create({
	button: { minHeight: 48, paddingHorizontal: spacing[4], borderWidth: 1, borderRadius: radius.small, alignItems: 'center', justifyContent: 'center' },
	title: { fontSize: fontSize.body, fontWeight: '600' },
});
