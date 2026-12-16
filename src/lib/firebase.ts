// setup only. functions that read and write data live in services/firebase
// packages
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getApp, getApps, initializeApp } from 'firebase/app';
import * as firebaseAuth from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// each variable must be written out in full for Expo to include it in the app
const firebaseConfig = {
	apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
	authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
	projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
	storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
	messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
	appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

// created on first use, so the app still opens before you add env values
export const getFirebaseApp = () => (getApps().length ? getApp() : initializeApp(firebaseConfig));

let auth: firebaseAuth.Auth | undefined;

// keeps people signed in between app launches
export const getFirebaseAuth = () => {
	if (auth) return auth;
	// only in Firebase's React Native build, so its types are missing
	const { getReactNativePersistence } = firebaseAuth as unknown as { getReactNativePersistence: (storage: unknown) => firebaseAuth.Persistence };
	try {
		auth = firebaseAuth.initializeAuth(getFirebaseApp(), { persistence: getReactNativePersistence(AsyncStorage) });
	} catch {
		// already set up, which happens on fast refresh
		auth = firebaseAuth.getAuth(getFirebaseApp());
	}
	return auth;
};

export const getFirebaseDb = () => getFirestore(getFirebaseApp());
