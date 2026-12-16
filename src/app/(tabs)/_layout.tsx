// packages
import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import type { ColorValue } from 'react-native';
// hooks
import { useTheme } from '@/hooks/use-theme';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

const icon = (name: IconName) =>
	function TabIcon({ color, size }: { color: ColorValue; size: number }) {
		return <Ionicons name={name} color={color as string} size={size} />;
	};

export default function TabsLayout() {
	const theme = useTheme();

	return (
		<Tabs screenOptions={{ tabBarActiveTintColor: theme.brand, animation: 'shift' }}>
			<Tabs.Screen name='index' options={{ title: 'Home', tabBarIcon: icon('home-outline') }} />
			<Tabs.Screen name='items' options={{ title: 'Items', tabBarIcon: icon('list-outline') }} />
			<Tabs.Screen name='settings' options={{ title: 'Settings', tabBarIcon: icon('settings-outline') }} />
		</Tabs>
	);
}
