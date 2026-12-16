// packages
import { useRef, useState } from 'react';
import { Alert, Text } from 'react-native';
// components
import { Button, Screen, Sheet, TextField, type SheetRef } from '@/components';
import { SocialButtons } from '@/components/social-buttons';
// contexts
import { useUser } from '@/contexts/user.context';
// hooks
import { useTheme } from '@/hooks/use-theme';

export default function SettingsScreen() {
	const theme = useTheme();
	const sheetRef = useRef<SheetRef>(null);
	const { user, linkPassword, signOut, deleteAccount } = useUser();
	// states
	const [password, setPassword] = useState('');
	const [email, setEmail] = useState('');
	const [newPassword, setNewPassword] = useState('');

	const run = async (action: () => Promise<void>) => {
		try {
			await action();
		} catch (error) {
			Alert.alert('Something went wrong', (error as Error).message);
		}
	};

	return (
		<Screen>
			<Text style={{ color: theme.text }}>Signed in as {user?.email ?? user?.displayName}</Text>
			<SocialButtons mode='link' />
			{/* people who started with WeChat can add email sign-in to the same account */}
			{!user?.email && (
				<>
					<TextField label='Email' value={email} onChangeText={setEmail} autoCapitalize='none' keyboardType='email-address' />
					<TextField label='New password (12+ characters)' value={newPassword} onChangeText={setNewPassword} secureTextEntry />
					<Button title='Add email sign-in' variant='outline' onPress={() => run(() => linkPassword({ email: email.trim(), password: newPassword }))} />
				</>
			)}
			<Button title='Sign out' variant='outline' onPress={() => run(signOut)} />
			{/* both stores require a way to delete an account from inside the app */}
			<Button title='Delete account' variant='danger' onPress={() => sheetRef.current?.present()} />
			<Sheet ref={sheetRef}>
				<Text style={{ color: theme.text }}>This permanently deletes your account and data. Enter your password to confirm (leave it empty if you never set one).</Text>
				<TextField inSheet label='Password' value={password} onChangeText={setPassword} secureTextEntry />
				<Button title='Delete forever' variant='danger' onPress={() => run(() => deleteAccount(password))} />
			</Sheet>
		</Screen>
	);
}
