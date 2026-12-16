// packages
import { useState } from 'react';
import { Alert, Text } from 'react-native';
// components
import { Button, TextField } from './primitives';
import { SocialButtons } from './social-buttons';
import { Screen } from './templates';
// constants
import { fontSize } from '@/constants/theme';
// hooks
import { useTheme } from '@/hooks/use-theme';
// types
import type { Credentials } from '@/types';

interface AuthFormProps {
	title: string;
	withUsername?: boolean;
	onSubmit: (data: Credentials) => Promise<void>;
	children?: React.ReactNode;
}

export const AuthForm = ({ title, withUsername = false, onSubmit, children }: AuthFormProps) => {
	const theme = useTheme();
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [username, setUsername] = useState('');

	const submit = async () => {
		if (!email.includes('@') || !password || (withUsername && !username)) return Alert.alert('Fill in every field.');
		try {
			await onSubmit({ email: email.trim(), password, username: username.trim() });
		} catch (error) {
			Alert.alert(title, (error as Error).message);
		}
	};

	return (
		<Screen edges={['top', 'left', 'right', 'bottom']}>
			<Text style={{ color: theme.text, fontSize: fontSize.title, fontWeight: '700' }}>{title}</Text>
			{withUsername && <TextField label='Username' value={username} onChangeText={setUsername} autoCapitalize='none' />}
			<TextField label='Email' value={email} onChangeText={setEmail} autoCapitalize='none' autoComplete='email' keyboardType='email-address' />
			<TextField label='Password' value={password} onChangeText={setPassword} secureTextEntry />
			<Button title={title} onPress={submit} />
			<SocialButtons mode='signin' />
			{children}
		</Screen>
	);
};
