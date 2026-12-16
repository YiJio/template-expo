// "Sign in with WeChat" and "Bind WeChat". needs a development build, not Expo Go
// packages
import ExpoWeChat, { type AuthResultPayload } from 'expo-wechat';
import { useEffect, useRef } from 'react';
import { Alert } from 'react-native';
// components
import { Button } from './primitives';
// contexts
import { useUser } from '@/contexts/user.context';
// services
import { authService } from '@/services';

const APP_ID = process.env.EXPO_PUBLIC_WECHAT_APP_ID;
const UNIVERSAL_LINK = process.env.EXPO_PUBLIC_WECHAT_UNIVERSAL_LINK;

export const SocialButtons: React.FC<{ mode: 'signin' | 'link' }> = ({ mode }) => {
	const { signInWithWeChat } = useUser();
	// ties WeChat's answer to the request this screen made
	const pending = useRef<string | null>(null);

	useEffect(() => {
		const subscription = ExpoWeChat.addListener('onAuthResult', async (result: AuthResultPayload) => {
			if (!pending.current || result.state !== pending.current) return;
			pending.current = null;
			if (!result.authResult || !result.code) return;
			try {
				if (mode === 'signin') await signInWithWeChat(result.code);
				else {
					await authService.linkWeChat(result.code);
					Alert.alert('WeChat is now bound to your account.');
				}
			} catch (error) {
				Alert.alert('WeChat', (error as Error).message);
			}
		});
		return () => subscription.remove();
	}, [mode, signInWithWeChat]);

	if (!APP_ID || !UNIVERSAL_LINK) return null;

	// add your privacy consent check before this: WeChat's SDK must not start without it
	const start = async () => {
		try {
			await ExpoWeChat.registerApp(APP_ID, UNIVERSAL_LINK);
			if (!(await ExpoWeChat.isWXAppInstalled())) return Alert.alert('Install WeChat first.');
			pending.current = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
			await ExpoWeChat.sendAuthRequest('snsapi_userinfo', pending.current);
		} catch (error) {
			Alert.alert('WeChat', (error as Error).message);
		}
	};

	return <Button title={mode === 'signin' ? 'Sign in with WeChat' : 'Bind WeChat'} variant='outline' onPress={start} />;
};
