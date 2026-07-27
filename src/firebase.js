import { getApps } from 'firebase/app'
import { getAuth } from 'firebase/auth'

const isFirebaseInitialized = () => getApps().length > 0
const getFirebaseAuth = () => (isFirebaseInitialized() ? getAuth(getApps()[0]) : null)

export { getFirebaseAuth, isFirebaseInitialized }
