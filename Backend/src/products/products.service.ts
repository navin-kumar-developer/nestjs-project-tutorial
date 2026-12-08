import { Injectable } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';
import { Firestore } from 'firebase-admin/firestore';

@Injectable()
export class ProductsService {
  private firestore: Firestore;

  constructor(private readonly firebaseService: FirebaseService) {
    this.firestore = this.firebaseService.getFirestore();
  }

  async create(productData: any) {
    // YAHAN FIX HAI: '...productData' use karke isko plain object banaya
    const plainData = { ...productData }; 
    
    const docRef = await this.firestore.collection('products').add(plainData);
    return { id: docRef.id, ...plainData };
  }

  async findAll() {
    const snapshot = await this.firestore.collection('products').get();
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }

  async remove(id: string) {
    await this.firestore.collection('products').doc(id).delete();
    return { message: 'Product deleted successfully' };
  }

  async findOne(id: string) {
    const doc = await this.firestore.collection('products').doc(id).get();
    if (!doc.exists) throw new Error('Product not found');
    return { id: doc.id, ...doc.data() };
  }

  async update(id: string, updateData: any) {
    // YAHAN BHI FIX HAI: Plain object banaya
    const plainUpdateData = { ...updateData };
    
    await this.firestore.collection('products').doc(id).update(plainUpdateData);
    return this.findOne(id);
  }
}