import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);

  isLoggedIn(): Observable<boolean> {
    // This simulates authentication state as an observable stream.
    // The state can be changed by login() and logout() methods.
    return this.isAuthenticatedSubject.asObservable();
  }

  login() {
    // In a real app, you'd have actual login logic here (e.g., API call)
    this.isAuthenticatedSubject.next(true);
  }

  logout() {
    this.isAuthenticatedSubject.next(false);
  }
}
