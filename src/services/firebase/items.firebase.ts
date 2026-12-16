// each person's items live under users/{uid}/items. protect them with firestore.rules
// packages
import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, updateDoc, type DocumentSnapshot } from 'firebase/firestore';
// libraries
import { getFirebaseAuth, getFirebaseDb } from '@/lib/firebase';
// types
import type { Item } from '@/types';
import type { ItemsService } from '../types';

const itemsRef = () => {
	const user = getFirebaseAuth().currentUser;
	if (!user) throw new Error('Sign in first.');
	return collection(getFirebaseDb(), 'users', user.uid, 'items');
};

const toItem = (snapshot: DocumentSnapshot) => ({ id: snapshot.id, ...snapshot.data() }) as Item;

export const itemsService: ItemsService = {
	async list() {
		return (await getDocs(itemsRef())).docs.map(toItem);
	},
	async get(id) {
		const snapshot = await getDoc(doc(itemsRef(), id));
		return snapshot.exists() ? toItem(snapshot) : null;
	},
	async create(data) {
		const ref = await addDoc(itemsRef(), { description: '', ...data });
		return (await this.get(ref.id))!;
	},
	async update(id, data) {
		await updateDoc(doc(itemsRef(), id), { ...data });
		return (await this.get(id))!;
	},
	async remove(id) {
		await deleteDoc(doc(itemsRef(), id));
	},
};
