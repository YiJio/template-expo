/*

screens, hooks and contexts import from here ONLY.
pick where data comes from by changing this one line, then delete the other folders:

* './mock'      no backend, saved on the device (default)
* './firebase'  Firebase Auth + Firestore
* './rest'      your own API (template-node / template-nest)

*/

export { authService, itemsService } from './mock';
