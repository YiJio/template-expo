// scrolling screen that stays above the keyboard and clear of notches
// packages
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
// hooks
import { useTheme } from '@/hooks/use-theme';
// styles
import { styles } from './styles';

// screens with a header or tab bar only need the side edges
export const Screen = ({ children, edges = ['left', 'right'] }: { children: React.ReactNode; edges?: Edge[] }) => {
	const theme = useTheme();

	return (
		<SafeAreaView edges={edges} style={[styles.fill, { backgroundColor: theme.background }]}>
			<KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.fill}>
				<ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps='handled'>
					{children}
				</ScrollView>
			</KeyboardAvoidingView>
		</SafeAreaView>
	);
};
