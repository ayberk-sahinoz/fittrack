import { initializeApp, getApp, getApps } from 'firebase/app';
import {
  initializeAuth,
  getAuth,
  getReactNativePersistence,
  browserLocalPersistence,
} from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Firebase yapılandırma bilgileri (fittrack-8f39b)
const firebaseConfig = {
  apiKey: 'AIzaSyDVxVfokcKfaRcbJPcJ0ZVmJCUbzql9dNY',
  authDomain: 'fittrack-8f39b.firebaseapp.com',
  projectId: 'fittrack-8f39b',
  storageBucket: 'fittrack-8f39b.firebasestorage.app',
  messagingSenderId: '737408735613',
  appId: '1:737408735613:web:9c3b5efdcf133d3b0d5414',
  measurementId: 'G-GF2P1SV1Z9',
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

let auth;

try {
  auth = initializeAuth(app, {
    persistence:
      Platform.OS === 'web'
        ? browserLocalPersistence
        : getReactNativePersistence(AsyncStorage),
  });
} catch (error) {
  if (error.code === 'auth/already-initialized') {
    auth = getAuth(app);
  } else {
    throw error;
  }
}

const db = getFirestore(app);

export { auth, db };
