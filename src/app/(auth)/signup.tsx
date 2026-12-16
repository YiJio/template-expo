// packages
import { router } from 'expo-router';
// components
import { AuthForm } from '@/components/auth-form';
import { Button } from '@/components';
// contexts
import { useUser } from '@/contexts/user.context';

export default function SignUpScreen() {
	const { signUp } = useUser();

	return (
		<AuthForm title='Sign up' withUsername onSubmit={signUp}>
			<Button title='I already have an account' variant='outline' onPress={() => router.back()} />
		</AuthForm>
	);
}
