import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private loggedIn = new BehaviorSubject<boolean>(false);
  private readonly USERNAME = 'smallco';
  private readonly PASSWORD = 'Peru123';

  constructor(private router: Router) {
    const stored = localStorage.getItem('auth');
    if (stored === 'true') {
      this.loggedIn.next(true);
    }
  }

  login(username: string, password: string): boolean {
    if (username === this.USERNAME && password === this.PASSWORD) {
      localStorage.setItem('auth', 'true');
      this.loggedIn.next(true);
      return true;
    }
    return false;
  }

  logout(): void {
    localStorage.removeItem('auth');
    this.loggedIn.next(false);
    this.router.navigate(['/login']);
  }

  isLoggedIn(): Observable<boolean> {
    return this.loggedIn.asObservable();
  }

  getAuthStatus(): boolean {
    return localStorage.getItem('auth') === 'true';
  }
}