// providers and the root stack
// packages
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
// contexts
import { UserProvider, useUser } from '@/contexts/user.context';

// keep the splash screen up until we know who is signed in
SplashScreen.preventAutoHideAsync();

const RootStack = () => {
	const { user, isLoading } = useUser();

	useEffect(() => {
		if (!isLoading) SplashScreen.hide();
	}, [isLoading]);

	if (isLoading) return null;

	// `animation` and `presentation` control the transition between screens
	return (
		<Stack screenOptions={{ animation: 'slide_from_right' }}>
			<Stack.Protected guard={Boolean(user)}>
				<Stack.Screen name='(tabs)' options={{ headerShown: false }} />
				<Stack.Screen name='items/[id]' options={{ title: 'Edit item' }} />
				<Stack.Screen name='modal' options={{ title: 'Modal', presentation: 'modal', animation: 'slide_from_bottom' }} />
			</Stack.Protected>
			<Stack.Protected guard={!user}>
				<Stack.Screen name='(auth)' options={{ headerShown: false, animation: 'fade' }} />
			</Stack.Protected>
		</Stack>
	);
};

export default function RootLayout() {
	const scheme = useColorScheme();

	return (
		<GestureHandlerRootView style={{ flex: 1 }}>
			<SafeAreaProvider>
				<ThemeProvider value={scheme === 'dark' ? DarkTheme : DefaultTheme}>
					<UserProvider>
						<BottomSheetModalProvider>
							<RootStack />
							<StatusBar style='auto' />
						</BottomSheetModalProvider>
					</UserProvider>
				</ThemeProvider>
			</SafeAreaProvider>
		</GestureHandlerRootView>
	);
}
