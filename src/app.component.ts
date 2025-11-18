import { Component, ChangeDetectionStrategy, signal, inject } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './services/auth.service';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterModule, CommonModule],
})
export class AppComponent {
  // Fix: Explicitly typed the `router` property to resolve a type inference issue.
  private router: Router = inject(Router);
  private authService = inject(AuthService);

  isAuthenticated = toSignal(this.authService.isLoggedIn(), { initialValue: false });

  isSidenavOpen = signal(false);

  navItems = [
    { path: '/home', icon: 'home', name: 'Početna' },
    { path: '/kvart', icon: 'user-group', name: 'Moj Kvart' },
    { path: '/firme', icon: 'building-storefront', name: 'Firme i Usluge' },
    { path: '/vijesti', icon: 'newspaper', name: 'Vijesti' },
    { path: '/prevoz', icon: 'bus', name: 'Javni Prevoz' },
    { path: '/usluge', icon: 'wrench-screwdriver', name: 'Gradske Usluge' },
  ];

  toggleSidenav() {
    this.isSidenavOpen.update(value => !value);
  }

  closeSidenav() {
    this.isSidenavOpen.set(false);
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/home']);
    this.closeSidenav();
  }
}