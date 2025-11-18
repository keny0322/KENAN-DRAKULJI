import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class FirebaseService {

  getCollection<T>(collectionPath: string): Observable<T[]> {
    console.log(`Getting collection from: ${collectionPath}`);
    // Simulate returning an empty array for any collection
    return of([]);
  }

  getDocument<T>(collectionPath: string, id: string): Observable<T | undefined> {
    console.log(`Getting document ${id} from: ${collectionPath}`);
    // Simulate not finding the document
    return of(undefined);
  }

  addDocument(collectionPath: string, data: any): Promise<void> {
    console.log(`Adding document to ${collectionPath} with data:`, data);
    // Simulate a successful add operation
    return Promise.resolve();
  }
}
