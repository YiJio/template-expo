// packages
import { router } from 'expo-router';
// components
import { AuthForm } from '@/components/auth-form';
import { Button } from '@/components';
// contexts
import { useUser } from '@/contexts/user.context';

export default function SignInScreen() {
	const { signIn } = useUser();

	return (
		<AuthForm title='Sign in' onSubmit={signIn}>
			<Button title='Create an account' variant='outline' onPress={() => router.push('/signup')} />
		</AuthForm>
	);
}
