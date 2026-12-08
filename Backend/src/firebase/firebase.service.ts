import { Injectable } from '@nestjs/common';
import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getFirestore, Firestore } from 'firebase-admin/firestore';
import * as serviceAccount from '../firebase-service-account.json';

@Injectable()
export class FirebaseService {
  private firestore: Firestore;

  constructor() {
    if (!getApps().length) {
      initializeApp({
        credential: cert(serviceAccount as any),
      });
      console.log('🔥 Firebase connected successfully!');
    }
    this.firestore = getFirestore();
  }

  getFirestore(): Firestore {
    return this.firestore;
  }
}