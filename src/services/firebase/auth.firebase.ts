// packages
import { createUserWithEmailAndPassword, deleteUser, EmailAuthProvider, reauthenticateWithCredential, signInWithEmailAndPassword, signOut, updateProfile, type User as FirebaseUser } from 'firebase/auth';
import { collection, deleteDoc, getDocs } from 'firebase/firestore';
// libraries
import { getFirebaseAuth, getFirebaseDb } from '@/lib/firebase';
// types
import type { AuthService } from '../types';

const toUser = (user: FirebaseUser) => ({ id: user.uid, email: user.email ?? '', username: user.displayName, displayName: user.displayName });

export const authService: AuthService = {
	async signUp({ email, password, username }) {
		const { user } = await createUserWithEmailAndPassword(getFirebaseAuth(), email, password);
		await updateProfile(user, { displayName: username });
		return toUser(user);
	},
	async signIn({ email, password }) {
		return toUser((await signInWithEmailAndPassword(getFirebaseAuth(), email, password)).user);
	},
	// Firebase has no WeChat provider: use the `rest` services for WeChat login
	async signInWithWeChat() {
		throw new Error('WeChat login needs your own API (rest services).');
	},
	async linkWeChat() {
		throw new Error('WeChat login needs your own API (rest services).');
	},
	async linkPassword() {
		throw new Error('Firebase accounts already have a password.');
	},
	async signOut() {
		await signOut(getFirebaseAuth());
	},
	async getCurrentUser() {
		const auth = getFirebaseAuth();
		await auth.authStateReady();
		return auth.currentUser ? toUser(auth.currentUser) : null;
	},
	async deleteAccount(password) {
		const user = getFirebaseAuth().currentUser;
		if (!user?.email) throw new Error('Sign in first.');
		// Firebase requires a fresh sign-in before deleting
		await reauthenticateWithCredential(user, EmailAuthProvider.credential(user.email, password));
		// add every place you store this person's data
		const items = await getDocs(collection(getFirebaseDb(), 'users', user.uid, 'items'));
		await Promise.all(items.docs.map((item) => deleteDoc(item.ref)));
		await deleteUser(user);
	},
};
